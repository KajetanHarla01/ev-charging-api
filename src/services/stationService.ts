
import type { Station } from "../models/station.js";
let stations: Station[] = [];

export const getAllStations = () => {
  return stations;
};
export const addStation = (name: string, price: number) => {
  const station: Station = {
    id: stations.length + 1,
    name: name,
    isActive: true,
    price: price
  }
  stations.push(station);
  return station;
};
export const updateStation = (
  stationId: number,
  data: { name?: string; price?: number; isActive?: boolean }
) => {
  const station = stations.find(s => s.id === stationId);
  if (!station) throw new Error("Station not found");

  if (data.name !== undefined) station.name = data.name;
  if (data.price !== undefined) station.price = data.price;
  if (data.isActive !== undefined) station.isActive = data.isActive;

  return station;
};
export const removeStation = (stationId: number) => {
  stations = stations.filter(s => s.id !== stationId);
  return true;
};