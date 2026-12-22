const {
    uploadToCloudinary
} = require('../config/cloudinary.config');

const uploadPDF = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                type: 'error',
                msg: 'Please select a PDF.'
            });
        }

        // Multer buffer → Cloudinary
        const result = await uploadToCloudinary(
            req.file.buffer,
            'modulesPdf'
        );

        return res.status(200).json({
            type: 'success',
            msg: 'PDF uploaded successfully',
            url: result.secure_url,
            publicId: result.public_id
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            type: 'error',
            msg: error.message
        });
    }
};

module.exports = { uploadPDF };