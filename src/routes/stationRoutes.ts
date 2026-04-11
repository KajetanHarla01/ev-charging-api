import express from "express";
import { requireRole } from "../middleware/requireRole.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { getStations, createStation, deleteStation, updateStation, getStationById } from "../controllers/stationController.js";

const router = express.Router();

router.get("/", getStations);
router.get("/:id", getStationById);
router.post("/", authMiddleware, requireRole("ADMIN"), createStation);
router.patch("/:id", authMiddleware, requireRole("ADMIN"), updateStation);
router.delete("/:id", authMiddleware, requireRole("ADMIN"), deleteStation);

export default router;