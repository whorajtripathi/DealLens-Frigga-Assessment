import 'dotenv/config';
import mongoose from 'mongoose';
import app from './app.js';

const PORT = process.env.PORT || 5000;

const requiredVariables = [
    'MONGODB_URI',
    'CLOUDINARY_CLOUD_NAME',
    'CLOUDINARY_API_KEY',
    'CLOUDINARY_API_SECRET',
    'GEMINI_API_KEY',
    'SERPAPI_KEY'
];

const startServer = async () => {
    const missingVariables = requiredVariables.filter(
        key => !process.env[key]?.trim()
    );

    if (missingVariables.length > 0) {
        console.error(
            `Missing environment variables: ${missingVariables.join(', ')}`
        );

        process.exit(1);
    }

    try {
        await mongoose.connect(process.env.MONGODB_URI);

        console.log('MongoDB connected successfully');

        const server = app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

        server.on('error', async (error) => {
            console.error('Server error:', error.code || error.name);
            await mongoose.disconnect();
            process.exit(1);
        });

    } catch (error) {
        console.error('Server startup failed:', error.name);
        process.exit(1);
    }
};

startServer();