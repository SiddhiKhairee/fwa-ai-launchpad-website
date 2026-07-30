import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import healthRouter from "./routes/health.js";
import signupRouter from "./routes/signup.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use("/api/health", healthRouter);
app.use("/api/signup", signupRouter);

app.listen(PORT, () => {
  console.log(`AI Launchpad backend running on port ${PORT}`);
});
