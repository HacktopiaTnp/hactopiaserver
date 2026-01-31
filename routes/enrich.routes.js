const express = require("express");
const enrichJobs = require("../services/enrichJobs");

const router = express.Router();

router.post("/run", async (req, res) => {
  try {
    const count = await enrichJobs();
    res.json({
      success: true,
      enriched: count
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
});

module.exports = router;
