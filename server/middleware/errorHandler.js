import multer from 'multer';

const errorHandler = (err, req, res, next) => {
    if (res.headersSent) {
        return next(err);
    }

    let statusCode = err.statusCode || err.status || 500;
    let message = 'Internal server error';

    // Handle Multer upload errors
    if (err instanceof multer.MulterError) {
        statusCode = 400;
        message = 'Invalid file upload';

        if (err.code === 'LIMIT_FILE_SIZE') {
            statusCode = 413;
            message = 'Image size must not exceed 5 MB';
        }
    }

    // Handle malformed JSON
    else if (err.type === 'entity.parse.failed') {
        statusCode = 400;
        message = 'Invalid JSON request body';
    }

    // Handle known client errors
    else if (
        Number.isInteger(statusCode) &&
        statusCode >= 400 &&
        statusCode < 500
    ) {
        message = err.message;
    }

    // Handle unexpected server errors
    else {
        statusCode = 500;
        console.error('Request failed:', err.name);
    }

    return res.status(statusCode).json({
        success: false,
        message
    });
};

export default errorHandler;