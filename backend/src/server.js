import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { connectDatabase } from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import userRoutes from "./routes/userRoutes.js";

const app = express();

function validateEnvironment() {
  const secret = process.env.JWT_SECRET?.trim();
  if (!secret || secret.length < 32 || secret.includes("replace_with_")) {
    throw new Error(
      "JWT_SECRET is missing or too short. Set a unique random secret (at least 32 characters) in backend/.env."
    );
  }
}

app.disable("x-powered-by");
app.use(helmet());

const origins = (process.env.CLIENT_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(cors({ origin: origins, credentials: false }));
app.use(express.json({ limit: "20kb" }));

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "GuardianX API" });
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: "draft-7",
  legacyHeaders: false,
});

app.use("/api/auth", authLimiter, authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/account", userRoutes);

app.use((err, _req, res, _next) => {
  if (err?.code === 11000) {
    return res.status(409).json({ message: "This email is already registered." });
  }
  console.error(err);
  return res.status(500).json({ message: "An unexpected server error occurred." });
});

const port = Number(process.env.PORT || 5000);

try {
  validateEnvironment();
  await connectDatabase();
  app.listen(port, () => {
    console.log(`GuardianX API listening at http://localhost:${port}`);
  });
} catch (error) {
  console.error(`GuardianX startup failed: ${error.message}`);
  process.exit(1);
}
