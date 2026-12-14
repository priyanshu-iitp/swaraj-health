

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import authRoutes from "./src/routes/authRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Security and middleware
app.use(helmet());
app.use(cors({
  origin: "http://localhost:5173"
}));
app.use(express.json({ limit: "10kb" }));

app.use("/api", rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  message: { message: "Too many requests. Please try again later." }
}));

// Authentication routes
app.use("/api/auth", authRoutes);

// Welcome route
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Swaraj Health API"
  });
});

// Backend health check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Swaraj Health backend is running!",
    timestamp: new Date().toISOString()
  });
});

app.listen(PORT, () => {
  console.log(`Swaraj Health API running at http://localhost:${PORT}`);
});
