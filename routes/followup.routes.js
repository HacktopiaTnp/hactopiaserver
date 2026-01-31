const express = require("express");
const FollowUp = require("../models/FollowUp");

const router = express.Router();

/**
 * CREATE follow-up
 */
router.post("/", async (req, res) => {
  const followUp = await FollowUp.create(req.body);
  res.json({ success: true, followUp });
});

/**
 * READ follow-ups (pending / completed)
 */
router.get("/", async (req, res) => {
  const filter = req.query.status ? { status: req.query.status } : {};
  const followUps = await FollowUp.find(filter)
    .populate({
      path: "interactionId",
      populate: ["companyId", "recruiterId"]
    })
    .sort({ dueDate: 1 });

  res.json({ success: true, followUps });
});

/**
 * MARK follow-up as completed
 */
router.put("/:id/complete", async (req, res) => {
  const followUp = await FollowUp.findByIdAndUpdate(
    req.params.id,
    { status: "Completed" },
    { new: true }
  );
  res.json({ success: true, followUp });
});

module.exports = router;
