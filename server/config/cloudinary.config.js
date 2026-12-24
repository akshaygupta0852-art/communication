const cloudinary = require('cloudinary').v2;

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true
});

function isCloudinaryConfigured() {
    const config = cloudinary.config();

    return Boolean(
        config.cloud_name &&
        config.api_key &&
        config.api_secret
    );
}

function uploadToCloudinary(buffer, folder = 'modulesPdf', publicId) {
    if (!isCloudinaryConfigured()) {
        throw new Error('Cloudinary is not configured.');
    }

    return new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream(
            {
                resource_type: 'raw',
                folder,
                public_id: publicId,
                overwrite: false,
            },
            (error, result) => {
                if (error) return reject(error);
                resolve(result);
            }
        ).end(buffer);
    });
}
async function deleteFromCloudinary(publicId) {
    if (!isCloudinaryConfigured()) {
        throw new Error('Cloudinary is not configured.');
    }

    return await cloudinary.uploader.destroy(publicId, {
        resource_type: 'raw',
        type: 'upload',
        invalidate: true
    });
}
module.exports = {
    isCloudinaryConfigured,
    uploadToCloudinary,
    deleteFromCloudinary
};