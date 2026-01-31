const cron = require("node-cron");
const scrapeUnstopJobs = require("../scrapers/unstopScraper");
const processRawJobs = require("../services/processRawJobs");
const enrichJobs = require("../services/enrichJobs");

cron.schedule("0 */6 * * *", async () => {
  
  await scrapeUnstopJobs();
  await processRawJobs();
  await enrichJobs();
});
