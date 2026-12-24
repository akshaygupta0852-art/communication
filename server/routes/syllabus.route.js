const router = require('express').Router();
const syllabus = require('../models/syllabus.model');
const validateToken = require('../middleware/validate.token');
const adminvalidateToken = require('../middleware/adminvalidate.token');
const PdfResources = require('../models/pdfResources.model');
const deleteFromCloudinary = require('../config/cloudinary.config').deleteFromCloudinary;

router.post('/add', adminvalidateToken , async (req, res) => {
    try {
        const {modWeek, modTitle, modCat, modDiff, modSummary, modTopics, modCredits} = req.body;

        const newModule = new syllabus({
            week: modWeek,
            title: modTitle,
            category: modCat,
            difficulty: modDiff,
            summary: modSummary,
            topics: modTopics.split('\n').filter(t => t.trim() !== ''),
            credits: modCredits
        });
        await newModule.save();
        res.status(201).json({
            message: 'Syllabus unit added successfully.',
            type: 'success',
            module: newModule
        });
    } catch (error) {
        console.error('Error adding syllabus unit:', error);
        res.status(400).json({ message: error.message, type : "error" });
    }
});
router.get('/all', async (req, res) => {
    try {
        const modules = await syllabus.find().sort({ week: 1, order: 1 });
        res.status(200).json({
            message: 'Syllabus units retrieved successfully.',
            type: 'success',
            modules: modules
        });
    } catch (error) {
        console.error('Error retrieving syllabus units:', error);
        res.status(400).json({ message: error.message, type : "error" });
    }
});
router.delete('/delete/:id', adminvalidateToken, async (req, res) => {
    try {
        const moduleId = req.params.id;
        const {pdfIds} = await syllabus.findById(moduleId);
        pdfIds.forEach(async (pdfId) => {
            const pdf = await PdfResources.findById(pdfId);
            if (pdf) {
                await deleteFromCloudinary(pdf.fileName);
                await PdfResources.findByIdAndDelete(pdfId);
            }
        });
        await syllabus.findByIdAndDelete(moduleId);
        res.status(200).json({
            message: 'Module deleted successfully.',
            type: 'success',
            module: "eletedModule"
        });
    } catch (error) {
        console.error('Error deleting module:', error);
        res.status(400).json({ message: error.message, type: 'error' });
    }
});

module.exports = router;