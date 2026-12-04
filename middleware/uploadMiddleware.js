const multer = require('multer');
const path = require('path');

// Define storage for uploaded files
const storage = multer.diskStorage({
    destination: (req,file,callback) => {
        callback(null, './uploads');
    },
    filename: (req,file,callback) => {
        callback(null,`image-${Date.now()}-${file.originalname}`);
    }
});


const fileFilter = (req,file,callback) => {

    if (
        file.mimetype == 'image/jpeg' ||
        file.mimetype == 'image/png'
    ) {
        callback(null, true);
    } else {
        const error = new Error('Only JPG and PNG images are allowed');
        error.statusCode = 400;
        callback(error);
    }
};


const multerMiddleware = multer({
    storage, fileFilter,
    limits: {
        fileSize: 2 * 1024 * 1024
    }
});

module.exports = multerMiddleware;