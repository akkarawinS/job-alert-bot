import "dotenv/config";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_KEY!
);

const response = await fetch("http://localhost:3000/api/jobs");

if (!response.ok) {
  throw new Error(`API Error: ${response.status}`);
}

const result = await response.json();

const jobs = result.data;

const seedJobs = jobs.map((job: any) => ({
  jobId: job.jobId,
  title: job.title,
  company: job.company,
  location: job.location,
  salary: job.salary,
  url: job.url,
  date_post: job.datePost,
  notified: true
}));

const { data, error } = await supabase
  .from("jobs")
  .upsert(seedJobs, {
    onConflict: "jobId",
    ignoreDuplicates: true
  })
  .select();

console.log("Inserted:", data);
console.log("Error:", error);