const express = require("express");
const processRawJobs = require("../services/processRawJobs");

const router = express.Router();

router.post("/run", async (req, res) => {
  try {
    const count = await processRawJobs();
    res.json({
      success: true,
      processed: count
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
});

module.exports = router;
