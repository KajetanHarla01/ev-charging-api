import type { Request, Response } from "express";
import { getAllStations, addStation, removeStation as removeStationService, updateStation as updateStationService, getStationById as getStationByIdService } from "../services/stationService.js";

export const getStations = async (req: Request, res: Response) => {
  const stations = await getAllStations();
  res.json(stations);
};

export const createStation = async (req: Request, res: Response) => {
  const { name, price } = req.body;
  if (!name || !price) {
    return res.status(400).json({ error: "Name and price are required" });
  }
  try {
    const station = await addStation(name, price);
    res.status(201).json(station);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};

export const removeStation = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  try {
    await removeStationService(id);
    res.status(204).send();
  } catch (err) {
    res.status(404).json({ error: "Station not found" });
  }
};

export const updateStation = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const data = req.body;

  try {
    const updated = await updateStationService(id, data);
    res.json(updated);
  } catch (err) {
    res.status(404).json({ error: "Station not found" });
  }
};

export const getStationById = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const station = await getStationByIdService(id);

  if (!station) {
    return res.status(404).json({ error: "Station not found" });
  }

  res.json(station);
};