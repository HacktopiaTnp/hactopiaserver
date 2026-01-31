const express = require("express");
const scrapeUnstopJobs = require("../scrapers/unstopScraper");

const router = express.Router();

router.post("/unstop", async (req, res) => {
  const count = await scrapeUnstopJobs();
  res.json({ success: true, scraped: count });
});

module.exports = router;
