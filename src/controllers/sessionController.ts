import type { Request, Response } from "express";
import { getAllSessions, removeSession, startSession as startSessionService, endSession as endSessionService, getActiveSessions as getActiveSessionsService, getSessionById as getSessionByIdService  } from "../services/sessionService.js";

export const getSessions = async (req: Request, res: Response) => {
  const users = await getAllSessions();
  res.json(users);
};

export const deleteSession = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  try {
      await removeSession(id);
      res.status(204).send();
    } catch (err) {
      res.status(404).json({ error: "Session not found" });
    }
};

export const startSession = async (req: Request, res: Response) => {
  const {userId, stationId} = req.body
  if (!userId || !stationId) {
    return res.status(400).json({ error: "userId and stationId are required" });
  }
  try {
    const session = await startSessionService(userId, stationId);
    res.status(201).json(session);  
  } catch (err) {
    res.status(404).json({ error: "User or Station not found" });
  }
};

export const endSession = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  try {
    const session = await endSessionService(id);
    res.json(session);
  } catch (err) {
    res.status(404).json({ error: "Session not found" });
  }
};

export const getActiveSessions = async (req: Request, res: Response) => {
  const sessions = await getActiveSessionsService();
  res.json(sessions);
};

export const getSessionById = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const session = await getSessionByIdService(id);
  if (!session) {
    return res.status(404).json({ error: "Session not found" });
  }
  res.json(session);
};