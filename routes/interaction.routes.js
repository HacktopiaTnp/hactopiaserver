const express = require("express");
const Interaction = require("../models/Interaction");
const generateInteractionSummary = require("../utils/aiSummary");

const router = express.Router();

/**
 * CREATE interaction (AI-generated summary)
 * POST /api/interactions
 */
router.post("/", async (req, res) => {
  try {
    const { rawNotes, ...rest } = req.body;

    if (!rawNotes) {
      return res.status(400).json({
        success: false,
        message: "rawNotes are required to generate summary"
      });
    }

    // Generate AI summary
    const aiSummary = await generateInteractionSummary(rawNotes);

    const interaction = await Interaction.create({
      ...rest,
      rawNotes,
      summary: aiSummary
    });

    res.json({
      success: true,
      interaction
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
});

/**
 * READ interactions
 * GET /api/interactions?companyId=&recruiterId=
 */
router.get("/", async (req, res) => {
  try {
    const filter = {};
    if (req.query.companyId) filter.companyId = req.query.companyId;
    if (req.query.recruiterId) filter.recruiterId = req.query.recruiterId;

    const interactions = await Interaction.find(filter)
      .populate("companyId recruiterId")
      .sort({ interactionDate: -1 });

    res.json({
      success: true,
      interactions
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
});

/**
 * UPDATE interaction (manual edits if needed)
 * PUT /api/interactions/:id
 */
router.put("/:id", async (req, res) => {
  try {
    const interaction = await Interaction.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!interaction) {
      return res.status(404).json({
        success: false,
        message: "Interaction not found"
      });
    }

    res.json({
      success: true,
      interaction
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
});

module.exports = router;
