import "dotenv/config";
import { syncJobs } from "./jobService.js";

await syncJobs();