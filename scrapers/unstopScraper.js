const { chromium } = require("playwright");
const RawJob = require("../models/RawJob");

const UNSTOP_URL =
  "https://unstop.com/jobs?quickApply=true&usertype=students&domain=2&oppstatus=open";

async function scrapeUnstopJobs() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  await page.goto(UNSTOP_URL, { timeout: 60000 });

  // 🔹 Step 1: Infinite scroll (VERY IMPORTANT)
  for (let i = 0; i < 8; i++) {
    await page.mouse.wheel(0, 4000);
    await page.waitForTimeout(2500);
  }

  // 🔹 Step 2: Extract jobs relative to each /jobs/ link
  const jobs = await page.evaluate(() => {
    const results = [];
    const jobLinks = Array.from(
      document.querySelectorAll("a[href^='/jobs/']")
    );

    jobLinks.forEach(link => {
      // Go up to a reasonably sized container (job card)
      let card = link.parentElement;
      for (let i = 0; i < 5 && card; i++) {
        if (card.innerText && card.innerText.length > 100) break;
        card = card.parentElement;
      }

      if (!card) return;

      const text = card.innerText
        .replace(/\s+/g, " ")
        .trim();

      const lines = text.split(" ").filter(Boolean);

      if (lines.length < 5) return;

      const title = link.innerText.trim();
      const url = link.href;

      // Heuristic extraction
      const companyMatch = text.match(/at\s+([A-Za-z0-9 &.,]+)/i);
      const company = companyMatch ? companyMatch[1].trim() : "Unknown";

      const location =
        text.toLowerCase().includes("remote")
          ? "Remote"
          : "Not specified";

      results.push({
        title,
        company,
        location,
        description: text,
        url
      });
    });

    return results;
  });

  await browser.close();

  // 🔹 Step 3: De-duplicate by URL
  const unique = new Map();
  for (const job of jobs) {
    if (!unique.has(job.url)) {
      unique.set(job.url, job);
    }
  }

  const finalJobs = Array.from(unique.values());

  // 🔹 Step 4: Store in MongoDB
  for (const job of finalJobs) {
    await RawJob.updateOne(
      { url: job.url },
      { $setOnInsert: { ...job, source: "Unstop" } },
      { upsert: true }
    );
  }

  return finalJobs.length;
}

module.exports = scrapeUnstopJobs;
