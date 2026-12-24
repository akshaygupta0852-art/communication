const mongoose = require('mongoose');

const pdfResourceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    fileName: { type: String, required: true },
    url: { type: String, required: true },
  },
  { timestamps: true },
);

const PdfResources = mongoose.model('PdfResources', pdfResourceSchema);
module.exports = PdfResources;