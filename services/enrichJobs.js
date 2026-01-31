const ProcessedJob = require("../models/ProcessedJob");
const EnrichedJob = require("../models/EnrichedJob");
const extractSkills = require("../utils/skillExtractor");

function inferJobType(text) {
  if (/intern/i.test(text)) return "Internship";
  if (/part[- ]?time/i.test(text)) return "Part-time";
  return "Full-time";
}

function inferExperience(text) {
  if (/senior|3\+|5\+/i.test(text)) return "Senior";
  if (/2[- ]?3 years|mid/i.test(text)) return "Mid";
  return "Entry";
}

function inferDomain(text) {
  if (/machine learning|ml|ai/i.test(text)) return "ML";
  if (/data|analysis|analytics/i.test(text)) return "Data";
  if (/web development|frontend|backend|full[- ]?stack/i.test(text)) return "WEB";
  if (/developer|engineer|software/i.test(text)) return "SDE";
  return "Non-Tech";
}


async function enrichJobs() {
  const processedJobs = await ProcessedJob.find();
  let enrichedCount = 0;

  for (const job of processedJobs) {
    const text = job.cleanDescription || "";

    const skills = extractSkills(text);
    const jobType = inferJobType(text);
    const experienceLevel = inferExperience(text);
    const domain = inferDomain(text);

    await EnrichedJob.updateOne(
      { processedJobId: job._id },
      {
        $set: {
          processedJobId: job._id,
          skills,
          jobType,
          experienceLevel,
          domain,
          keywords: [...skills, domain, jobType].map(k => k.toLowerCase())
        }
      },
      { upsert: true }
    );

    
    enrichedCount++;
  }

  return enrichedCount;
}


module.exports = enrichJobs;
