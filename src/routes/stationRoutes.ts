import express from "express";
import { getStations, createStation, removeStation, updateStation, getStationById } from "../controllers/stationController.js";

const router = express.Router();

router.get("/", getStations);
router.get("/:id", getStationById);
router.post("/", createStation);
router.patch("/:id", updateStation);
router.delete("/:id", removeStation);

export default router;