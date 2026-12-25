const mongoose = require("mongoose");

const testSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    TestOf: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "syllabus",
      required: true,
    },

    questions: [
      {
        questionText: {
          type: String,
          required: true,
          trim: true,
        },

        options: {
          type: [String],
          required: true,
          validate: {
            validator: (arr) => arr.length >= 2,
            message: "At least two options are required",
          },
        },

        correctAnswer: {
          type: String,
          required: true,
        },

        credits: {
          type: Number,
          required: true,
          min: 1,
        },
      },
    ],

    passingCredits: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  { timestamps: true }
);

const Test = mongoose.model("Test", testSchema);

module.exports = Test;