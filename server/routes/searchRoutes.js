// // searchRoutes.js — Defines WHAT URLs exist in your API
// // Think of routes like a menu — they list what the kitchen (controller) can make
// // Route = URL + HTTP method + which controller function to call


import express from 'express';
import { rateLimit } from 'express-rate-limit';

import {
    createSearch,
    getSearch,
    getHistory
} from '../controllers/searchController.js';

import upload from '../middleware/upload.js';

const router = express.Router();

const searchLimiter = rateLimit({
    windowMs: 60 * 60 * 1000,
    limit: 20,

    standardHeaders: 'draft-7',
    legacyHeaders: false,

    keyGenerator: () => 'assessment-demo',

    skip: () => process.env.NODE_ENV !== 'production',

    message: {
        success: false,
        message: 'Demo search limit reached. Please try again later.'
    }
});

router.get('/history', getHistory);

router.post('/', searchLimiter, upload.single('image'), createSearch);

router.get('/:id', getSearch);

export default router;