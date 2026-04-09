import type { Request, Response } from "express";
import { idParamSchema, startSessionSchema } from "../schemas/sessionSchema.js";
import { getAllSessions, removeSession, startSession as startSessionService, endSession as endSessionService, getActiveSessions as getActiveSessionsService, getSessionById as getSessionByIdService  } from "../services/sessionService.js";

export const getSessions = async (req: Request, res: Response) => {
  const sessions = await getAllSessions();
  res.json(sessions);
};

export const deleteSession = async (req: Request, res: Response) => {
  try {

    const parsedId = idParamSchema.parse(req.params)
    await removeSession(parsedId.id);
    res.status(204).send();

  } catch (err: any){

    if (err.name === "ZodError") {
      return res.status(400).json({ error: "Invalid data" });
    }
    res.status(400).json({ error: err.message });

  }
};

export const startSession = async (req: Request, res: Response) => {
  try {

    const parsed = startSessionSchema.parse(req.body);
    const session = await startSessionService(parsed.userId, parsed.stationId);
    res.status(201).json(session);  

  } catch (err: any) {

    if (err.name === "ZodError") {
      return res.status(400).json({ error: "Invalid data" });
    }
    res.status(400).json({ error: err.message });

  }
};

export const endSession = async (req: Request, res: Response) => {
  try {

    const parsedId = idParamSchema.parse(req.params);
    const session = await endSessionService(parsedId.id);
    res.json(session);

  } catch (err: any){

    if (err.name === "ZodError") {
      return res.status(400).json({ error: "Invalid data" });
    }
    res.status(400).json({ error: err.message });

  }
};

export const getActiveSessions = async (req: Request, res: Response) => {
  const sessions = await getActiveSessionsService();
  res.json(sessions);
};

export const getSessionById = async (req: Request, res: Response) => {
  try {

    const parsedId = idParamSchema.parse(req.params);
    const session = await getSessionByIdService(parsedId.id);
    res.json(session);

  } catch (err: any) {

    if (err.name === "ZodError") {
      return res.status(400).json({ error: "Invalid data" });
    }
    res.status(400).json({ error: err.message });

  }
};