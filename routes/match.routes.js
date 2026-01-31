const express = require("express");
const matchJobsForStudent = require("../services/matchJobs");

const router = express.Router();

router.get("/:studentId", async (req, res) => {
  try {
    const matches = await matchJobsForStudent(req.params.studentId);
    res.json({
      success: true,
      matches
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
});

module.exports = router;
