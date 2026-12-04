const errorMiddleware = (err, req, res, next) => {

    console.log(err);

    let statusCode = err.statusCode || 500;
    let message = err.message || "Internal Server Error";

    if (err.name == "CastError") {
        statusCode = 400;
        message = "Invalid Profile ID";
    }

    if (err.code == 11000) {
        statusCode = 400;
        message = "Email already exists";
    }

    if (err.name == "ValidationError") {
        statusCode = 400;
        message = err.message;
    }

    if (err.code == "LIMIT_FILE_SIZE") {
        statusCode = 400;
        message = "Image size must not exceed 2 MB";
    }

    res.status(statusCode).json({
        success: false,
        message: message,
        data: null
    });
};

module.exports = errorMiddleware