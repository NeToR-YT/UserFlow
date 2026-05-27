import { Router } from "express";
import userRoutes from "./userRoutes";

const router = Router();

// Mount resource routers
router.use("/api/users", userRoutes);

// Health-check endpoint
router.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

export default router;
