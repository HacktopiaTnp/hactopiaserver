const mongoose = require("mongoose");

const processedJobSchema = new mongoose.Schema({
  rawJobId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "RawJob"
  },

  title: String,
  company: String,
  location: String,

  cleanDescription: String,

  source: String,
  url: { type: String, unique: true },

  processedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("ProcessedJob", processedJobSchema);
