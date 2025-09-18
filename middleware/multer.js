const multer = require('multer');

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, './uploads')
    },

    filename: (req, file, cb) => {
        const randomNmber = Math.floor(Math.random)
        const ext = file.mimetype.split('/') [1]
        const uniqueExt = `IMG_${Date.now()}${randomNmber}.${ext}`
        cb(null,uniqueExt)
    }
});

const fileFilter = (req, file, cb)=> {
    if (file.mimetype.startsWith('image/')) {
        cb(null, true)
    }else{
        cb(new Error('invalid file format,only imae file allowed'))
    }
}

const limits = {
    fileSize: 1024 * 1024 * 1
};
const uploads = multer({
    storage,
    fileFilter,
    limits
})

module.exports = uploads