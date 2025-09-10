// middleware/errorMiddleware.js

// Error handling middleware
const errorHandler = (err, req, res, next) => {
    console.error(`[ERROR] ${err.message}`); // Log to console
    if (process.env.NODE_ENV === 'development') {
        console.error(err.stack); // Show full stack trace in dev
    }

    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

    res.status(statusCode).json({
        message: err.message || 'Something went wrong',
        stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
    });
};

module.exports = errorHandler;
