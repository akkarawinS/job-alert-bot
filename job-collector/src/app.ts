import "dotenv/config";
import express from "express";
import { router as apiRoutes } from './routes/job.routes.js'
// import { startScheduler } from "./service/scheduler.js";


const app = express();

app.use('/api', apiRoutes);

app.use(express.json());

// startScheduler();

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`)
})

