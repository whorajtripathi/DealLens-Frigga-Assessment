import mongoose from 'mongoose';
import cloudinaryService from '../services/cloudinaryService.js';
import { analyzeProduct, rankResults } from '../services/geminiService.js';
import { searchProducts } from '../services/searchService.js';
import Search from '../models/Search.js';
import { createSearchProcessor } from '../services/searchWorkflow.js';

// Process product search in the background
const processSearch = createSearchProcessor({
    searchModel: Search,
    analyzeProduct,
    searchProducts,
    rankResults
});


// Create a new product search
export const createSearchHandler = ({
    searchModel = Search,
    uploadImage = cloudinaryService.uploadImage,
    runSearch = processSearch
} = {}) => async (req, res, next) => {
    try {
        const rawText = req.body?.productText;
        const imageFile = req.file;

        // Validate input type
        if (rawText !== undefined && typeof rawText !== 'string') {
            return res.status(400).json({
                success: false,
                message: 'Product description must be a string'
            });
        }

        const productText = rawText?.trim() || '';

        // Require at least one valid input
        if (!imageFile && !productText) {
            return res.status(400).json({
                success: false,
                message: 'Please provide an image or product description'
            });
        }

        // Limit description length
        if (productText.length > 1000) {
            return res.status(400).json({
                success: false,
                message: 'Product description must not exceed 1000 characters'
            });
        }

        let imageUrl = null;
        const inputType = imageFile ? 'image' : 'text';

        if (imageFile) {
            try {
                imageUrl = await uploadImage(imageFile.buffer);
            } catch {
                throw new Error('Image upload failed');
            }
        }

        const newSearch = await searchModel.create({
            inputType,
            imageUrl,
            productDescription: productText || 'Analyzing image...',
            results: [],
            status: 'processing'
        });

        res.status(201).json({
            success: true,
            message: 'Search started',
            searchId: newSearch._id,
            imageUrl,
            inputType
        });

        // Continue independently after sending the response
        void runSearch(
            newSearch._id,
            imageUrl,
            productText
        );

    } catch (error) {
        next(error);
    }
};

export const createSearch = createSearchHandler();

// Retrieve an individual search
export const getSearch = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid search ID format'
            });
        }

        const search = await Search.findById(id);

        if (!search) {
            return res.status(404).json({
                success: false,
                message: 'Search not found'
            });
        }

        return res.json({
            success: true,
            search
        });

    } catch (error) {
        next(error);
    }
};


// Retrieve recent search history
export const getHistory = async (req, res, next) => {
    try {
        const searches = await Search.find()
            .sort({ createdAt: -1 })
            .limit(20);

        return res.json({
            success: true,
            searches
        });

    } catch (error) {
        next(error);
    }
};