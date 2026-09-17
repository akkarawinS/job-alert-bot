import { syncJobs } from "./jobService.js";

export const startScheduler = () => {
    const interval = 10 * 60 * 1000;

    const runSync = async () => {
        console.log("Running job sync...");

        try {
            await syncJobs();
            console.log("Job sync completed");
        } catch (error) {
            console.error("Job sync failed:", error);
        }
    };

    console.log("Scheduler started");

    runSync();

    setInterval(runSync, interval);
};