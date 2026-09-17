import { Router } from 'express';
import { getJobs } from '../controller/job.controller.js';

export const router = Router();

router.get('/jobs', getJobs);