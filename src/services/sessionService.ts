import type { Session } from "../models/session.js";
import { getAllStations } from "./stationService.js";
import { getAllUsers } from "./userService.js";

let sessions: Session[] = [];

export const getAllSessions = () => {
  return sessions;
};
export const startSession = (userId: number, stationId: number) => {
  const user = getAllUsers().find(u => u.id === userId);
  if (!user) throw new Error("User not found");

  const station = getAllStations().find(s => s.id === stationId);
  if (!station) throw new Error("Station not found");
  if (!station.isActive) throw new Error("Station is not active");

  const isBusy = sessions.some(
    s => s.stationId === stationId && !s.endTime
  );
  if (isBusy) throw new Error("Station is already in use");

  const session: Session = {
    id: sessions.length + 1,
    userId,
    stationId,
    startTime: new Date(),
    endTime: null,
    cost: 0
  };

  sessions.push(session);
  return session;
};
export const endSession = (sessionId: number) => {
  const session = sessions.find(s => s.id === sessionId);
  if (!session) throw new Error("Session not found");
  if (!session.startTime) {
    throw new Error("Session not started");
  }
  if (session.endTime) {
    throw new Error("Session already ended");
  }
  session.endTime = new Date();

  const diffMs = session.endTime.getTime() - session.startTime.getTime();
  const diffHours = diffMs / (1000 * 60 * 60);

  const station = getAllStations().find(s => s.id === session.stationId);
  if (!station) throw new Error("Station not found");

  session.cost = diffHours * station.price;

  return session;
};
export const removeSession = (sessionId: number) => {
  sessions = sessions.filter(s => s.id !== sessionId);
  return true;
};