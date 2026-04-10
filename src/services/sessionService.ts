
import { prisma } from "../lib/prisma.js";
import { NotFoundError, ConflictError } from "../errors/errors.js";

export const getAllSessions = async () => {
  return await prisma.session.findMany({
    orderBy: { id: "asc" }
  });
};

export const startSession = async (userId: number, stationId: number) => {
  const station = await prisma.station.findUnique({
    where: { id: stationId}
  });
  const user = await prisma.user.findUnique({
    where: { id: userId}
  });
  if (!user) throw new NotFoundError("User not found");
  if (!station) throw new NotFoundError("Station not found");
  if (!station.isActive) throw new ConflictError("Station is not active")
  const activeSession = await prisma.session.findFirst({
    where: {
      stationId,
      endTime: null
    }
  });
  if (activeSession) {
    throw new ConflictError("Station already in use");
  }
  const session = await prisma.session.create({
    data: {userId: userId, stationId: stationId, startTime: new Date(), endTime: null, cost: 0}
  });
  return session;
};

export const endSession = async (sessionId: number) => {
  const session = await prisma.session.findUnique({
    where: { id: sessionId }
  });
  if (!session) throw new ConflictError("Session not found");
  if (session.endTime) throw new ConflictError("Session already ended");
  const station = await prisma.station.findUnique({
    where: { id: session.stationId }
  });
  if (!station) throw new NotFoundError("Station not found");
  const endTime = new Date();
  const diffMs = endTime.getTime() - session.startTime.getTime();
  const diffHours = diffMs / (1000 * 60 * 60);
  const cost = diffHours * station.price;
  return prisma.session.update({
    where: { id: sessionId },
    data: {
      endTime,
      cost
    }
  });
};

export const removeSession = async (sessionId: number) => {
  const session = await prisma.session.delete({
    where: {id: sessionId}
  });
  return session;
};

export const getSessionById = async (sessionId: number) => {
  const session = await prisma.session.findUnique({
    where: {id: sessionId},
    include: {
      user: true,
      station: true
    }
  });
  if (!session) {
    throw new NotFoundError("Session not found");
  }
  return session;
};

export const getActiveSessions = async () => {
  return await prisma.session.findMany({
    where: {endTime: null},
    orderBy: { startTime: "desc" }
  });
};