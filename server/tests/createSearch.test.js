import test from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import request from 'supertest';

import {
    createSearchHandler
} from '../controllers/searchController.js';

import upload from '../middleware/upload.js';
import errorHandler from '../middleware/errorHandler.js';

const searchId = '507f1f77bcf86cd799439011';

const createTestApp = (overrides = {}) => {
    const createdRecords = [];
    const backgroundJobs = [];

    const handler = createSearchHandler({
        searchModel: {
            async create(data) {
                createdRecords.push(data);

                return {
                    ...data,
                    _id: searchId
                };
            }
        },

        uploadImage: async () =>
            'https://res.cloudinary.com/demo/image/upload/test.jpg',

        runSearch: async (...args) => {
            backgroundJobs.push(args);
        },

        ...overrides
    });

    const app = express();

    app.use(express.json());

    app.post('/api/search', upload.single('image'), handler);

    app.use(errorHandler);

    return { app, createdRecords, backgroundJobs };
};


// TEST 19: Successful text search creation
test('POST /api/search successfully creates a text search', async () => {
    const { app, createdRecords, backgroundJobs } =
        createTestApp();

    const response = await request(app)
        .post('/api/search')
        .send({ productText: 'Samsung Galaxy S24' });

    assert.equal(response.status, 201);
    assert.equal(response.body.success, true);
    assert.equal(response.body.searchId, searchId);
    assert.equal(response.body.inputType, 'text');

    assert.equal(createdRecords.length, 1);
    assert.equal(createdRecords[0].status, 'processing');

    assert.deepEqual(backgroundJobs[0], [
        searchId,
        null,
        'Samsung Galaxy S24'
    ]);
});


// TEST 20: Successful image-only search creation
test('POST /api/search successfully creates an image-only search', async () => {
    const { app, createdRecords, backgroundJobs } =
        createTestApp();

    const image = Buffer.from(
        'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jWZkAAAAASUVORK5CYII=',
        'base64'
    );

    const response = await request(app)
        .post('/api/search')
        .attach('image', image, {
            filename: 'product.png',
            contentType: 'image/png'
        });

    assert.equal(response.status, 201);
    assert.equal(response.body.success, true);
    assert.equal(response.body.inputType, 'image');

    assert.equal(createdRecords[0].inputType, 'image');
    assert.equal(createdRecords[0].status, 'processing');

    assert.equal(backgroundJobs.length, 1);
});


// TEST 21: Image upload service failure
test('POST /api/search handles image upload failure', async () => {
    const { app, createdRecords, backgroundJobs } =
        createTestApp({
            uploadImage: async () => {
                throw new Error('Simulated Cloudinary failure');
            }
        });

    const response = await request(app)
        .post('/api/search')
        .attach('image', Buffer.from('Test image'), {
            filename: 'product.png',
            contentType: 'image/png'
        });

    assert.equal(response.status, 500);
    assert.equal(response.body.success, false);

    assert.equal(createdRecords.length, 0);
    assert.equal(backgroundJobs.length, 0);
});

// Test 22: Combined image and text search
test('POST /api/search accepts both image and product description', async () => {
    const { app, createdRecords, backgroundJobs } =
        createTestApp();

    const image = Buffer.from(
        'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jWZkAAAAASUVORK5CYII=',
        'base64'
    );

    const response = await request(app)
        .post('/api/search')
        .field('productText', 'Samsung Galaxy S24')
        .attach('image', image, {
            filename: 'product.png',
            contentType: 'image/png'
        });

    assert.equal(response.status, 201);
    assert.equal(response.body.inputType, 'image');

    assert.equal(
        createdRecords[0].productDescription,
        'Samsung Galaxy S24'
    );

    assert.deepEqual(backgroundJobs[0], [
        searchId,
        response.body.imageUrl,
        'Samsung Galaxy S24'
    ]);
});