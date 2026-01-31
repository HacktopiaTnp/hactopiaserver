const mongoose = require("mongoose");

const enrichedJobSchema = new mongoose.Schema({
  processedJobId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "ProcessedJob"
  },

  skills: [String],
  domain: String,          // SDE / Data / ML / Non-Tech
  jobType: String,         // Internship / Full-time / Part-time
  experienceLevel: String, // Entry / Mid / Senior

  keywords: [String],

  enrichedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("EnrichedJob", enrichedJobSchema);
