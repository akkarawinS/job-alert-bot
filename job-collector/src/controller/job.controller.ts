import type { Request, Response } from "express";

import { scrapeJobs } from '../srapper/job.js'


export const getJobs = async (req: Request, res: Response) => {
    try {
        const searchUrl: string = "https://www.jobthai.com/jobsearch/computer-it,programmer-software-engineer";

        const jobs = await scrapeJobs(searchUrl);

        return res.status(200).json({ success: true, data: jobs })
            ;
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Fail to get a jobs data'
        });
    }
}