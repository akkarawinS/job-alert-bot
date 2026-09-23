import "dotenv/config";
import { syncJobs } from "./service/jobService.js";

try {
    await syncJobs();

    console.log("Job sync completed");
    process.exit(0);
} catch (error) {
    console.error("Job sync failed:", error);
    process.exit(1);
}