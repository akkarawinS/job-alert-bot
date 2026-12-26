import { scrapeJobs } from "../src/srapper/jobthai.scraper.js";
import "dotenv/config";


const url = process.env.URL ?? "";

if(!url){
  throw new Error("URL is missing");
}else{
  console.log(`scraping from ${url}`);
}

const jobs = await scrapeJobs(url);

console.table(jobs.slice(0, 10).map(( { jobId, title, company, salary }) => ({
  jobId,title,company,salary,
})));

console.log("Sample job:", jobs[0]);

