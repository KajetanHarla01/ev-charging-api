import type { Request, Response } from "express";
import { getAllSessions, removeSession, startSession as startSessionService, endSession as endSessionService  } from "../services/sessionService.js";

export const getSessions = (req: Request, res: Response) => {
  const users = getAllSessions();
  res.json(users);
};

export const deleteSession = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  try {
      removeSession(id);
      res.status(204).send();
    } catch (err) {
      res.status(404).json({ error: "Session not found" });
    }
};

export const startSession = (req: Request, res: Response) => {
  const {userId, stationId} = req.body
  if (!userId || !stationId) {
    return res.status(400).json({ error: "userId and stationId are required" });
  }
  try {
    const session = startSessionService(userId, stationId);
    res.status(201).json(session);  
  } catch (err) {
    res.status(404).json({ error: "User or Station not found" });
  }
};

export const endSession = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  try {
    const session = endSessionService(id);
    res.json(session);
  } catch (err) {
    res.status(404).json({ error: "Session not found" });
  }
};

export const getActiveSessions = (req: Request, res: Response) => {
  const sessions = getAllSessions().filter(s => !s.endTime);
  res.json(sessions);
};

export const getSessionById = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const station = getAllSessions().find(s => s.id === id);
  if (!station) {
    return res.status(404).json({ error: "Session not found" });
  }
  res.json(station);
};