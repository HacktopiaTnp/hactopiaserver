const express = require("express");
const Interaction = require("../models/Interaction");
const FollowUp = require("../models/FollowUp");

const router = express.Router();

/**
 * Engagement summary
 */
router.get("/engagement", async (req, res) => {
  const totalInteractions = await Interaction.countDocuments();
  const pendingFollowUps = await FollowUp.countDocuments({ status: "Pending" });
  const completedFollowUps = await FollowUp.countDocuments({ status: "Completed" });

  res.json({
    success: true,
    stats: {
      totalInteractions,
      pendingFollowUps,
      completedFollowUps
    }
  });
});

module.exports = router;
