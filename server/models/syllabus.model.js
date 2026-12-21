const mongoose = require('mongoose');

const syllabusModuleSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    week: { type: Number, required: true },
    title: { type: String, required: true },
    category: { type: String, required: true },
    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard"],
      required: true,
    },
    summary: { type: String, required: true },
    topics: { type: [String], default: [] },
    outcomes: { type: [String], default: [] },
    credits: { type: Number, default: 25 },
    pdfIds: { type: [String], default: [] },
    order: { type: Number, default: 1 },
  },
  { timestamps: true },
);
const SyllabusModule = mongoose.model('SyllabusModule', syllabusModuleSchema);

module.exports = SyllabusModule;