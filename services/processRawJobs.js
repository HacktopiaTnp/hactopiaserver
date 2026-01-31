const RawJob = require("../models/RawJob");
const ProcessedJob = require("../models/ProcessedJob");
const cleanText = require("../utils/textCleaner");

async function processRawJobs() {
  const rawJobs = await RawJob.find();

  let processedCount = 0;

  for (const job of rawJobs) {
    const cleaned = cleanText(job.description);

    const result = await ProcessedJob.updateOne(
      { url: job.url },
      {
        $setOnInsert: {
          rawJobId: job._id,
          title: job.title?.trim(),
          company: job.company?.trim(),
          location: job.location?.trim() || "Not specified",
          cleanDescription: cleaned,
          source: job.source,
          url: job.url
        }
      },
      { upsert: true }
    );

    if (result.upsertedCount > 0) {
      processedCount++;
    }
  }

  return processedCount;
}

module.exports = processRawJobs;
