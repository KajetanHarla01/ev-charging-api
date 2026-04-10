import { prisma } from "../lib/prisma.js";
import { NotFoundError, BadRequestError, ConflictError } from "../errors/errors.js";

export const getAllStations = async () => {
  return prisma.station.findMany({
    orderBy: { id: "asc" }
  });
};

export const addStation = async (name: string, price: number) => {
  const station = await prisma.station.create({
    data: {name, price}
  });
  return station;
};

export const updateStation = async (
  stationId: number,
  data: { name?: string | undefined; price?: number | undefined; isActive?: boolean | undefined}
) => {
  if (!data || Object.keys(data).length === 0) {
    throw new BadRequestError("No data to update");
  }
  const cleanData = Object.fromEntries(
    Object.entries(data).filter(([_, value]) => value !== undefined)
  );
  const station = await prisma.station.update({
    where: {id: stationId},
    data: cleanData
  });
  return station;
};

export const removeStation = async (stationId: number) => {
  const active = await prisma.session.findFirst({
    where: {
      stationId,
      endTime: null
    }
  });

  if (active) {
    throw new ConflictError("Cannot delete station with active session");
  }
  const station = await prisma.station.delete({
    where: {id: stationId}
  });
  return station;
};

export const getStationById = async (stationId: number) => {
  const station = await prisma.station.findUnique({
    where: {id: stationId}
  });
  if (!station) {
    throw new NotFoundError("Station not found");
  }
  return station;
};