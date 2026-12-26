import { scrapeJobs } from "../src/srapper/jobthai.scraper.js";
import "dotenv/config";


const url = process.env.URL;

if (!url) {
  throw new Error("URL is missing");
}

console.log(`Scraping from ${url}`);

const jobs = await scrapeJobs(url);

console.log(`Found ${jobs.length} jobs.`);

if (jobs.length === 0) {
  console.warn("No jobs found.");
} else {
  console.table(
    jobs.slice(0, 10).map(({ jobId, title, company, salary }) => ({
      jobId,
      title,
      company,
      salary,
    }))
  );

  console.log("Sample job:", jobs[0]);
}

