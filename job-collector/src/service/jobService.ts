import { supabase } from "../config/supabase.js";
import { scrapeJobs } from "../srapper/jobthai.scraper.js";
import { sendJobNotification } from "./discordService.js";


export const syncJobs = async () => {

    const searchUrl = process.env.URL;

    if (!searchUrl) {
        throw new Error("URL environment variable is not defined");
    }

    const jobs = await scrapeJobs(searchUrl);

    let newJobCount = 0;

    for (const job of jobs) {

        const { data: existingJob, error } = await supabase
            .from("jobs")
            .select("id, jobId")
            .eq("jobId", job.jobId)
            .maybeSingle();

        if (error) {
            throw error;
        }

        if (existingJob) {
            console.log(`Already exists: ${job.jobId}`);
            continue;
        }

        const { error: insertError } = await supabase
            .from("jobs")
            .insert({
                jobId: job.jobId,
                title: job.title,
                company: job.company,
                location: job.location,
                salary: job.salary,
                url: job.url,
                date_post: job.datePost,
                notified: false
            });

        if (insertError) {
            throw insertError;
        }

        newJobCount++;

        console.log(`New job: ${job.jobId}`);

        await sendJobNotification({ ...job, logo: job.logo ?? "" });

        const { error: updateError } = await supabase
            .from("jobs")
            .update({
                notified: true,
                notified_at: new Date().toISOString()
            })
            .eq("jobId", job.jobId);

        if (updateError) {
            throw updateError;
        }
    }

    if (newJobCount === 0) {
        console.log("Scan completed: No new jobs found.");

    }

};