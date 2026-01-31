
const mongoose = require("mongoose");

const rawJobSchema = new mongoose.Schema({
  title: String,
  company: String,
  location: String,
  description: String,
  source: String,
  url: String,
  scrapedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("RawJob", rawJobSchema);
