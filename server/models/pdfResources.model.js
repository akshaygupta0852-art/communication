const mongoose = require('mongoose');

const pdfResourceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    category: { type: String, required: true },
    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard", "All Levels"],
      default: "All Levels",
    },
    pages: { type: Number, default: 1 },
    description: { type: String, required: true },
    fileName: { type: String, required: true },
    storageType: {
      type: String,
      enum: ["local", "cloudinary"],
      default: "local",
    },
    cloudinaryUrl: { type: String },
    downloadCount: { type: Number, default: 0 },
    credits: { type: Number, default: 10 },
  },
  { timestamps: true },
);

const PdfResources = mongoose.model('PdfResources', pdfResourceSchema);
module.exports = PdfResources;