const errorHandler = (err, req, res, next) => {
    console.error(err.stack);

    // Default to 500 server error
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    res.status(statusCode);

    res.json({
        message: err.message || 'Internal Server Error',
        // Show stack trace only if not in production
        stack: process.env.NODE_ENV === 'production' ? null : err.stack,
    });
};

module.exports = errorHandler;
