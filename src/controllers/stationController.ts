import type { Request, Response } from "express";
import { createStationSchema, updateStationSchema, idParamSchema } from "../schemas/stationSchema.js";
import { getAllStations, addStation, removeStation as removeStationService, updateStation as updateStationService, getStationById as getStationByIdService } from "../services/stationService.js";

export const getStations = async (req: Request, res: Response) => {
  const stations = await getAllStations();
  res.json(stations);
};

export const createStation = async (req: Request, res: Response) => {
  try {

    const parsed = createStationSchema.parse(req.body);
    const station = await addStation(parsed.name, parsed.price);
    res.status(201).json(station);

  } catch (err: any) {

    if (err.name === "ZodError") {
      return res.status(400).json({ error: "Invalid data" });
    }
    res.status(400).json({ error: err.message });

  }
};

export const deleteStation = async (req: Request, res: Response) => {
  try {

    const parsed = idParamSchema.parse(req.params);
    await removeStationService(parsed.id);
    res.status(204).send();

  } catch (err:any) {

    if (err.name === "ZodError") {
      return res.status(400).json({ error: "Invalid data" });
    }
    res.status(400).json({ error: err.message });

  }
};

export const updateStation = async (req: Request, res: Response) => {
  try {

    const parsed = updateStationSchema.parse(req.body);
    const parsedId = idParamSchema.parse(req.params);
    const updated = await updateStationService(parsedId.id, parsed);
    res.json(updated);

  } catch (err: any) {

    if (err.name === "ZodError") {
      return res.status(400).json({ error: "Invalid data" });
    }
    res.status(400).json({ error: err.message });

  }
};

export const getStationById = async (req: Request, res: Response) => {
  try {

    const parsedId = idParamSchema.parse(req.params);
    const station = await getStationByIdService(parsedId.id);
    res.json(station);

  } catch (err: any) {

    if (err.name === "ZodError") {
      return res.status(400).json({ error: "Invalid data" });
    }
    res.status(400).json({ error: err.message });

  } 
};