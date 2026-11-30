import multer from "multer";
import fs from "fs";
import path from "path";
import crypto from "crypto";

const uploadDir = path.resolve("src/uploads");

fs.mkdirSync(uploadDir, { recursive: true });

const allowedFormats = [
    ".mp4",
    ".mov",
    ".avi",
    ".mkv",
    ".webm"
];


const allowedMimeTypes = [
    "video/mp4",
    "video/quicktime",
    "video/x-msvideo",
    "video/x-matroska",
    "video/webm"
];

const storage = multer.diskStorage({

    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },

    filename: (req, file, cb) => {

        const extension = path.extname(file.originalname).toLowerCase();

        const uniqueName = crypto.randomUUID() + extension;

        cb(null, uniqueName);

    }

});

const fileFilter = (req, file, cb) => {

    const extension = path.extname(file.originalname).toLowerCase();

    const isValidExtension = allowedFormats.includes(extension);

    const isValidMimeType = allowedMimeTypes.includes(file.mimetype);

    if (isValidExtension && isValidMimeType) {
        cb(null, true);
    } else {
        cb(new Error("Unsupported video format"));
    }

};

const upload = multer({

    storage,

    fileFilter,

    limits: {
        fileSize: 500 * 1024 * 1024,
        files: 1
    }

});

export default upload;