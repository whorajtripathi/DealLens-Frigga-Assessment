import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';

import app from '../app.js';
import Search from '../models/Search.js';


// TEST 1: Malformed JSON
test('POST /api/search rejects malformed JSON', async () => {
    const response = await request(app)
        .post('/api/search')
        .set('Content-Type', 'application/json')
        .send('{');

    assert.equal(response.status, 400);
    assert.equal(response.body.success, false);
    assert.equal(
        response.body.message,
        'Invalid JSON request body'
    );
});


// TEST 2: Empty search input
test('POST /api/search rejects empty input', async () => {
    const response = await request(app)
        .post('/api/search')
        .send({});

    assert.equal(response.status, 400);
    assert.equal(response.body.success, false);
    assert.equal(
        response.body.message,
        'Please provide an image or product description'
    );
});


// TEST 3: Invalid description type
test('POST /api/search rejects non-string description', async () => {
    const response = await request(app)
        .post('/api/search')
        .send({ productText: 123 });

    assert.equal(response.status, 400);
    assert.equal(
        response.body.message,
        'Product description must be a string'
    );
});


// TEST 4: Description length validation
test('POST /api/search rejects oversized description', async () => {
    const response = await request(app)
        .post('/api/search')
        .send({ productText: 'a'.repeat(1001) });

    assert.equal(response.status, 400);
    assert.equal(response.body.success, false);
});


// TEST 5: Invalid MongoDB ID
test('GET /api/search/:id rejects invalid ID', async () => {
    const response = await request(app)
        .get('/api/search/invalid-id');

    assert.equal(response.status, 400);
    assert.equal(
        response.body.message,
        'Invalid search ID format'
    );
});


// TEST 6: Missing search record
test('GET /api/search/:id returns 404 for missing search', async (t) => {
    t.mock.method(Search, 'findById', async () => null);

    const response = await request(app)
        .get('/api/search/000000000000000000000000');

    assert.equal(response.status, 404);
    assert.equal(response.body.success, false);
    assert.equal(response.body.message, 'Search not found');
});


// TEST 7: Existing search record
test('GET /api/search/:id returns existing search', async (t) => {
    const searchId = '507f1f77bcf86cd799439011';

    const mockSearch = {
        _id: searchId,
        productDescription: 'Samsung Galaxy S24',
        status: 'completed',
        results: []
    };

    t.mock.method(Search, 'findById', async (id) => {
        assert.equal(id, searchId);
        return mockSearch;
    });

    const response = await request(app)
        .get(`/api/search/${searchId}`);

    assert.equal(response.status, 200);
    assert.equal(response.body.success, true);
    assert.equal(response.body.search._id, searchId);
    assert.equal(response.body.search.status, 'completed');
});


// TEST 8: Invalid image type
test('POST /api/search rejects non-image uploads', async () => {
    const response = await request(app)
        .post('/api/search')
        .attach('image', Buffer.from('Test file'), {
            filename: 'test.txt',
            contentType: 'text/plain'
        });

    assert.equal(response.status, 400);
    assert.equal(response.body.success, false);
});


// TEST 9: Oversized image upload
test('POST /api/search rejects images larger than 5 MB', async () => {
    const oversizedImage = Buffer.alloc(6 * 1024 * 1024);

    const response = await request(app)
        .post('/api/search')
        .attach('image', oversizedImage, {
            filename: 'large.png',
            contentType: 'image/png'
        });

    assert.equal(response.status, 413);
    assert.equal(response.body.success, false);
    assert.equal(
        response.body.message,
        'Image size must not exceed 5 MB'
    );
});


// TEST 10: Retrieve search history
test('GET /api/search/history returns recent searches', async (t) => {
    const mockSearches = [
        {
            productDescription: 'Samsung Galaxy S24',
            status: 'completed'
        }
    ];

    t.mock.method(Search, 'find', () => ({
        sort(sortOptions) {
            assert.deepEqual(sortOptions, { createdAt: -1 });
            return this;
        },

        async limit(value) {
            assert.equal(value, 20);
            return mockSearches;
        }
    }));

    const response = await request(app)
        .get('/api/search/history');

    assert.equal(response.status, 200);
    assert.equal(response.body.success, true);
    assert.deepEqual(response.body.searches, mockSearches);
});


// TEST 11: Database health check without connection
test('GET /api/health returns 503 when database is disconnected', async () => {
    const response = await request(app)
        .get('/api/health');

    assert.equal(response.status, 503);
    assert.equal(response.body.database, 'disconnected');
});


// TEST 12: Disallowed CORS origin
test('API rejects unauthorized CORS origin', async () => {
    const response = await request(app)
        .get('/')
        .set('Origin', 'https://untrusted.example');

    assert.equal(response.status, 403);
});