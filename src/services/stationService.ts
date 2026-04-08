import { prisma } from "../lib/prisma.js";

export const getAllStations = async () => {
  return prisma.station.findMany({
    orderBy: { id: "asc" }
  });
};
export const addStation = async (name: string, price: number) => {
  if (!name || price <= 0) {
    throw new Error("Invalid station data");
  }
  const station = await prisma.station.create({
    data: {name, price}
  });
  return station;
};
export const updateStation = async (
  stationId: number,
  data: { name?: string; price?: number; isActive?: boolean }
) => {
  if (!data || Object.keys(data).length === 0) {
    throw new Error("No data to update");
  }
  const station = await prisma.station.update({
    where: {id: stationId},
    data: data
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
    throw new Error("Cannot delete station with active session");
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
  return station;
};