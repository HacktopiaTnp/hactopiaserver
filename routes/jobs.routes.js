const express = require("express");
const EnrichedJob = require("../models/EnrichedJob");
const ProcessedJob = require("../models/ProcessedJob");

const router = express.Router();

/**
 * GET /api/jobs/enriched
 * Fetch all enriched jobs (job listing page)
 */
router.get("/enriched", async (req, res) => {
  try {
    const jobs = await EnrichedJob.find()
      .populate("processedJobId", "title company location source url")
      .lean();

    const response = jobs.map(j => ({
      id: j._id, // EnrichedJob ID
      title: j.processedJobId?.title,
      company: j.processedJobId?.company,
      location: j.processedJobId?.location,
      domain: j.domain,
      jobType: j.jobType,
      experienceLevel: j.experienceLevel,
      skills: j.skills,
      source: j.processedJobId?.source,
      url: j.processedJobId?.url
    }));

    res.json({ success: true, jobs: response });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

/**
 * GET /api/jobs/:id
 * Fetch full job details (job detail page)
 * NOTE: :id = EnrichedJob._id
 */
router.get("/:id", async (req, res) => {
  try {
    const enriched = await EnrichedJob.findById(req.params.id)
      .populate("processedJobId")
      .lean();

    if (!enriched) {
      return res.status(404).json({
        success: false,
        message: "Job not found"
      });
    }

    res.json({
      success: true,
      job: {
        title: enriched.processedJobId.title,
        company: enriched.processedJobId.company,
        location: enriched.processedJobId.location,
        description: enriched.processedJobId.cleanDescription,
        domain: enriched.domain,
        jobType: enriched.jobType,
        experienceLevel: enriched.experienceLevel,
        skills: enriched.skills,
        source: enriched.processedJobId.source,
        url: enriched.processedJobId.url
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
