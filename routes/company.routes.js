const express = require("express");
const Company = require("../models/Company");

const router = express.Router();


router.post("/", async (req, res) => {
  const company = await Company.create(req.body);
  res.json({ success: true, company });
});

/**
 * READ all companies
 */
router.get("/", async (req, res) => {
  const companies = await Company.find().lean();
  res.json({ success: true, companies });
});

/**
 * READ one company
 */
router.get("/:id", async (req, res) => {
  const company = await Company.findById(req.params.id);
  if (!company) return res.status(404).json({ success: false });
  res.json({ success: true, company });
});

/**
 * UPDATE company
 */
router.put("/:id", async (req, res) => {
  const company = await Company.findByIdAndUpdate(req.params.id, req.body, {
    new: true
  });
  res.json({ success: true, company });
});

/**
 * DELETE company
 */
router.delete("/:id", async (req, res) => {
  await Company.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

module.exports = router;
