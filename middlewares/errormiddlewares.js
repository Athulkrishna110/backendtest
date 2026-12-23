const errorMiddleware = (err, req, res, next) => {

    let statusCode = err.statusCode || 500;
    let message = err.message || 'Internal Server Error';

    // MongoDB validation error
    if (err.name === 'ValidationError') {
        statusCode = 400;
        message = err.message;
    }

    // Invalid MongoDB ID
    if (err.name === 'CastError') {
        statusCode = 400;
        message = 'Invalid ID format';
    }

    // Duplicate email
    if (err.code === 11000) {
        statusCode = 400;
        message = 'Email already exists';
    }

    res.status(statusCode).json({
        success: false,
        message,
        data: {}
    });
};

module.exports = errorMiddleware;