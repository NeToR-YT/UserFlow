import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import routes from "./routes";
import { errorHandler } from "./middleware/errorHandler";

const app = express();
const PORT = parseInt(process.env.PORT || "3001", 10);

// ── Global middleware ────────────────────────────────
app.use(cors()); // Allow all origins in development
app.use(express.json());

// ── Routes ───────────────────────────────────────────
app.use(routes);

// ── Error handling (must be registered AFTER routes) ─
app.use(errorHandler);

// ── Start server ─────────────────────────────────────
app.listen(PORT, () => {
  console.log(`🚀 UserFlow server running at http://localhost:${PORT}`);
  console.log(`   Environment: ${process.env.NODE_ENV || "development"}`);
});

export default app;
