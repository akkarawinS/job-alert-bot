import "dotenv/config";
import { syncJobs } from "./service/jobService.js";

console.log(
    "Discord env exists:",
    Boolean(process.env.DISCORD_WEBHOOK_URL)
);

try {
    await syncJobs();

    console.log("Job sync completed");
    process.exit(0);
} catch (error) {
    console.error("Job sync failed:", error);
    process.exit(1);
}