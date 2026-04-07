import type { Request, Response } from "express";
import { getAllStations, addStation, removeStation as removeStationService, updateStation as updateStationService } from "../services/stationService.js";

export const getStations = (req: Request, res: Response) => {
  const stations = getAllStations();
  res.json(stations);
};

export const createStation = (req: Request, res: Response) => {
  const { name, price } = req.body;

  if (!name || !price) {
    return res.status(400).json({ error: "Name and price are required" });
  }

  const station = addStation(name, price);
  res.status(201).json(station);
};

export const removeStation = (req: Request, res: Response) => {
  const id = Number(req.params.id);

  try {
    removeStationService(id);
    res.status(204).send();
  } catch (err) {
    res.status(404).json({ error: "Station not found" });
  }
};

export const updateStation = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const data = req.body;

  try {
    const updated = updateStationService(id, data);
    res.json(updated);
  } catch (err) {
    res.status(404).json({ error: "Station not found" });
  }
};

export const getStationById = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const station = getAllStations().find(s => s.id === id);

  if (!station) {
    return res.status(404).json({ error: "Station not found" });
  }

  res.json(station);
};