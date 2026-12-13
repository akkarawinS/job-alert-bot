import "dotenv/config";
import { syncJobs } from "../../service/jobService.js";

await syncJobs();