import { scrapeJobs } from "../src/srapper/jobthai.scraper.js";
import "dotenv/config";


const main = async () => {
  const url = process.env.URL

  if (!url) {
    throw new Error("Missing URL");
  }


  const jobs = await scrapeJobs(url);


  if (jobs.length === 0) {
    console.warn("No jobs found.");
    return;
  }

  console.table(
    jobs.slice(0, 10).map(({ jobId, title, company, salary }) => ({
      jobId,
      title,
      company,
      salary,
    }))
  );

  console.log("Sample job:", jobs[0]);
};

main().catch((error) => {
  console.error("Scraping failed:", error);
  process.exitCode = 1;
});