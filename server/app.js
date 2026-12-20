import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

import searchRoutes from './routes/searchRoutes.js';
import errorHandler from './middleware/errorHandler.js';

const app = express();

// CORS configuration
const allowedOrigins = (
    process.env.ALLOWED_ORIGINS ||
    'http://localhost:5173,https://deal-lens-two.vercel.app,https://deal-lens-l2b08vooq-rst2026.vercel.app'
)
    .split(',')
    .map(origin => origin.trim())
    .filter(Boolean);

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        const error = new Error('Origin not allowed');
        error.statusCode = 403;

        return callback(error);
    },
    credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API routes
app.use('/api/search', searchRoutes);

// Health check
app.get('/api/health', (req, res) => {
    const isConnected = mongoose.connection.readyState === 1;

    res.status(isConnected ? 200 : 503).json({
        status: isConnected ? 'ok' : 'unavailable',
        message: 'DealLens server health check',
        database: isConnected ? 'connected' : 'disconnected'
    });
});

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        status: 'ok',
        message: 'DealLens Server is running'
    });
});

// Centralized error handler
app.use(errorHandler);

export default app;