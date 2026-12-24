const router = require("express").Router();
const SyllabusModule = require("../models/syllabus.model");
const upload = require("../middleware/multer");
const validateAdmin = require("../middleware/adminvalidate.token");
const { uploadToCloudinary, deleteFromCloudinary } = require("../config/cloudinary.config");
const PdfResources = require("../models/pdfResources.model");

router.post(
  "/add/:moduleId",
  validateAdmin,
  upload.single("pdf"),
  async (req, res) => {
    try {
      const moduleId = req.params.moduleId;
      const moduleFound = await SyllabusModule.findById(moduleId);
      if (!moduleFound) {
        return res.status(404).json({ message: "Module not found" });
      }
      if (!req.file) {
        return res.status(400).json({ message: "No PDF file uploaded" });
      }
      const pdf = req.file;
      const uploadResult = await uploadToCloudinary(
        pdf.buffer,
        "modulesPdf",
        `${moduleId}_${Date.now()}.pdf`,
      );
      const createdPdf = await PdfResources.create({
        title: req.body.title,
        fileName: uploadResult.public_id,
        url: uploadResult.secure_url,
      });
      await createdPdf.save();
      moduleFound.pdfIds.push(createdPdf._id);
      await moduleFound.save();
      res
        .status(200)
        .json({
          message: "PDF uploaded successfully",
          type: "success",
          pdf: createdPdf,
        });
    } catch (error) {
      console.error("Error uploading PDF:", error);
      res.status(500).json({ message: "Internal server error", type: "error" });
    }
  },
);
router.get("/pdfs", async (req, res) => {
  try {
    const pdfs = await PdfResources.find();
    res
      .status(200)
      .json({ message: "PDFs fetched successfully", type: "success", pdfs });
  } catch (error) {
    console.error("Error fetching PDFs:", error);
    res.status(500).json({ message: "Internal server error", type: "error" });
  }
});
router.delete("/delete/:moduleId/:pdfId", validateAdmin, async (req, res) => {
  try {
    const { moduleId, pdfId } = req.params;
    const moduleFound = await SyllabusModule.findById(moduleId);
    if (!moduleFound) {
      return res.status(404).json({ message: "Module not found" });
    }
    const pdfFound = await PdfResources.findById(pdfId);
    deleteFromCloudinary(pdfFound.fileName);
    if (!pdfFound) {
      return res.status(404).json({ message: "PDF not found" });
    }
    await PdfResources.findByIdAndDelete(pdfId);
    moduleFound.pdfIds = moduleFound.pdfIds.filter(
      (id) => id.toString() !== pdfId,
    );
    await moduleFound.save();
    res
      .status(200)
      .json({ message: "PDF deleted successfully", type: "success" });
  } catch (error) {
    console.error("Error deleting PDF:", error);
    res.status(500).json({ message: "Internal server error", type: "error" });
  }
});
module.exports = router;
