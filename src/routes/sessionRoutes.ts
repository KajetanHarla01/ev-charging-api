import express from "express";
import { requireOwnership } from "../middleware/requireOwnership.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { getSessionById, startSession, endSession, getSessions, getActiveSessions, deleteSession } from "../controllers/sessionController.js";

const router = express.Router();

router.get("/", authMiddleware, requireOwnership((req) => Number(req.params.id)), getSessions);
router.get("/active", authMiddleware, requireOwnership((req) => Number(req.params.id)), getActiveSessions);
router.get("/:id", authMiddleware, requireOwnership((req) => Number(req.params.id)), getSessionById);
router.post("/start", authMiddleware, requireOwnership((req) => Number(req.params.id)), startSession);
router.patch("/:id", authMiddleware, requireOwnership((req) => Number(req.params.id)), endSession);
router.delete("/:id", authMiddleware, requireOwnership((req) => Number(req.params.id)), deleteSession);

export default router;
