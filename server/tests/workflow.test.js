import test from 'node:test';
import assert from 'node:assert/strict';

import { createSearchProcessor } from '../services/searchWorkflow.js';

const productData = {
    productName: 'Samsung Galaxy S24',
    searchQuery: 'Samsung Galaxy S24 best price'
};

const searchResults = [
    {
        position: 1,
        title: 'Samsung Galaxy S24',
        price: '₹50,000'
    }
];

const rankedResults = [
    {
        rank: 1,
        title: 'Samsung Galaxy S24',
        price: '₹50,000'
    }
];


// Creates isolated dependencies for every test
const createTestDependencies = (overrides = {}) => {
    const updates = [];

    const dependencies = {
        searchModel: {
            async findByIdAndUpdate(id, update) {
                updates.push({ id, ...update });
            }
        },

        analyzeProduct: async () => productData,
        searchProducts: async () => searchResults,
        rankResults: async () => rankedResults,

        ...overrides
    };

    return {
        updates,
        processSearch: createSearchProcessor(dependencies)
    };
};


// TEST 13: Successful search workflow
test('Search workflow completes and saves ranked results', async () => {
    const { updates, processSearch } =
        createTestDependencies();

    await processSearch('test-id', null, 'Samsung Galaxy S24');

    assert.equal(updates[0].status, 'analyzed');
    assert.equal(updates[1].status, 'completed');
    assert.deepEqual(updates[1].results, rankedResults);
});


// TEST 14: Gemini analysis failure
test('Search workflow marks search failed when analysis fails', async () => {
    const { updates, processSearch } =
        createTestDependencies({
            analyzeProduct: async () => {
                throw new Error('Simulated Gemini failure');
            }
        });

    await processSearch('test-id', null, 'Samsung Galaxy S24');

    assert.equal(updates.at(-1).status, 'failed');
});


// TEST 15: SerpAPI failure
test('Search workflow marks search failed when product search fails', async () => {
    const { updates, processSearch } =
        createTestDependencies({
            searchProducts: async () => {
                throw new Error('Simulated SerpAPI failure');
            }
        });

    await processSearch('test-id', null, 'Samsung Galaxy S24');

    assert.equal(updates[0].status, 'analyzed');
    assert.equal(updates.at(-1).status, 'failed');
});


// TEST 16: No products found
test('Search workflow handles empty search results', async () => {
    const { updates, processSearch } =
        createTestDependencies({
            searchProducts: async () => []
        });

    await processSearch('test-id', null, 'Unknown product');

    assert.equal(updates.at(-1).status, 'failed');
    assert.equal(
        updates.at(-1).error,
        'No products found'
    );
});


// TEST 17: Gemini ranking failure
test('Search workflow marks search failed when ranking fails', async () => {
    const { updates, processSearch } =
        createTestDependencies({
            rankResults: async () => {
                throw new Error('Simulated ranking failure');
            }
        });

    await processSearch('test-id', null, 'Samsung Galaxy S24');

    assert.equal(updates.at(-1).status, 'failed');
});


// TEST 18: Empty ranked products
test('Search workflow handles empty ranked results', async () => {
    const { updates, processSearch } =
        createTestDependencies({
            rankResults: async () => []
        });

    await processSearch('test-id', null, 'Samsung Galaxy S24');

    assert.equal(updates.at(-1).status, 'failed');
    assert.equal(
        updates.at(-1).error,
        'No valid ranked products found'
    );
});


// Test 23: Recoverable database write failure
test('Search workflow records failure after a recoverable database error', async () => {
    let attempts = 0;
    const successfulUpdates = [];

    const { processSearch } = createTestDependencies({
        searchModel: {
            async findByIdAndUpdate(id, update) {
                attempts++;

                if (attempts === 1) {
                    throw new Error('Simulated database write failure');
                }

                successfulUpdates.push(update);
            }
        }
    });

    await processSearch(
        'test-id',
        null,
        'Samsung Galaxy S24'
    );

    assert.equal(attempts, 2);
    assert.equal(successfulUpdates.length, 1);
    assert.equal(successfulUpdates[0].status, 'failed');
});