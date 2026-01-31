const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const DBConnection = require("./config/db");

// ======================
// Route Imports
// ======================
const scrapeRoutes = require("./routes/scrape.routes");
const processRoutes = require("./routes/process.routes");
const enrichRoutes = require("./routes/enrich.routes");
const matchRoutes = require("./routes/match.routes");
const jobRoutes = require("./routes/jobs.routes");

// Recruiter Outreach & Engagement
const companyRoutes = require("./routes/company.routes");
const recruiterRoutes = require("./routes/recruiter.routes");
const interactionRoutes = require("./routes/interaction.routes");
const followUpRoutes = require("./routes/followup.routes");

// Analytics
const analyticsRoutes = require("./routes/analytics.routes");

// ======================
// App & Config
// ======================
dotenv.config();
DBConnection();

const app = express();

// ======================
// Middleware
// ======================
app.use(cors());
app.use(express.json());

// ======================
// CORE PIPELINE ROUTES
// ======================
app.use("/api/scrape", scrapeRoutes);     // Raw job scraping
app.use("/api/process", processRoutes);   // Cleaning jobs
app.use("/api/enrich", enrichRoutes);     // Skill/domain enrichment
app.use("/api/match", matchRoutes);       // Student-job matching
app.use("/api/jobs", jobRoutes);           // Frontend job APIs

// ======================
// RECRUITER OUTREACH ROUTES
// ======================
app.use("/api/companies", companyRoutes);
app.use("/api/recruiters", recruiterRoutes);
app.use("/api/interactions", interactionRoutes);
app.use("/api/followups", followUpRoutes);

// ======================
// ANALYTICS ROUTES
// ======================
app.use("/api/analytics", analyticsRoutes);

// ======================
// HEALTH CHECK
// ======================
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "TnP AI Platform Backend is running"
  });
});

// ======================
// SERVER START
// ======================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
