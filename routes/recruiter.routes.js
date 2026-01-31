const express = require("express");
const Recruiter = require("../models/Recruiter");
const mongoose = require("mongoose");

const router = express.Router();

/**
 * CREATE recruiter / HR contact
 * POST /api/recruiters
 */
router.post("/", async (req, res) => {
  try {
    const recruiter = await Recruiter.create(req.body);
    res.json({ success: true, recruiter });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

/**
 * READ recruiters
 * GET /api/recruiters
 * GET /api/recruiters?companyId=xxx
 */

router.get("/", async (req, res) => {
  try {
    const filter = {};

    if (req.query.companyId) {
      // ✅ SAFE validation
      if (!mongoose.Types.ObjectId.isValid(req.query.companyId)) {
        return res.status(400).json({
          success: false,
          error: "Invalid companyId format"
        });
      }

      filter.companyId = req.query.companyId; // let mongoose cast safely
    }

    const recruiters = await Recruiter.find(filter)
      .populate("companyId", "name industry location")
      .lean();

    res.json({ success: true, recruiters });
  } catch (err) {
    console.error("Recruiter fetch error:", err);
    res.status(500).json({
      success: false,
      error: "Server error"
    });
  }
});




/**
 * UPDATE recruiter
 * PUT /api/recruiters/:id
 */
router.put("/:id", async (req, res) => {
  try {
    const recruiter = await Recruiter.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!recruiter) {
      return res.status(404).json({
        success: false,
        message: "Recruiter not found"
      });
    }

    res.json({ success: true, recruiter });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

/**
 * DELETE recruiter
 * DELETE /api/recruiters/:id
 */
router.delete("/:id", async (req, res) => {
  try {
    await Recruiter.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
