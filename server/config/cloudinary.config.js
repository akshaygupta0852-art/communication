import {v2 as cloudinary} from 'cloudinary';

export function isCloudinaryConfigured() {
    return cloudinary.config().cloud_name && cloudinary.config().api_key && cloudinary.config().api_secret;
}

let configured = false;
function configureCloudinary() {
    if (!configured && isCloudinaryConfigured()) {
        cloudinary.config({
            cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
            api_key: process.env.CLOUDINARY_API_KEY,
            api_secret: process.env.CLOUDINARY_API_SECRET,
            secure: true
        });
        configured = true;
    }
}

export function uploadToCloudinary(buffer, folder, publicId) {
    if (!isCloudinaryConfigured()) {
        throw new Error('Cloudinary is not configured. Please set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in your environment variables.');
    }
    return new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream(
            { folder, public_id: publicId },
            (error, result) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(result);
                }
            }
        ).end(buffer);
    });
}