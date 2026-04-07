import express from "express";
import { getSessionById, startSession, endSession, getSessions, getActiveSessions, deleteSession } from "../controllers/sessionController.js";

const router = express.Router();

router.get("/", getSessions);
router.get("/active", getActiveSessions);
router.get("/:id", getSessionById);
router.post("/start", startSession);
router.post("/:id/end", endSession);
router.delete("/:id", deleteSession);

export default router;
