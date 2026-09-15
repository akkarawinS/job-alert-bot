import "dotenv/config";
import express from "express";
import { router as apiRoutes } from './routes/job.routes.js'


const app = express();

app.use('/api', apiRoutes);

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Hello World" });
});


app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`)
})

