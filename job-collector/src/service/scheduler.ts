import { syncJobs } from "./jobService.js";

const now = new Date();

const dateTime = now.toLocaleString("th-TH", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
});

export const startScheduler = () => {
    const interval = 5 * 60 * 1000;

    const runSync = async () => {
        console.log("Running job sync...");

        try {
            await syncJobs();
            console.log(`Job sync completed at ${dateTime}`);
        } catch (error) {
            console.error("Job sync failed:", error);
        }
    };

    console.log("Scheduler started");

    runSync();

    setInterval(runSync, interval);
};