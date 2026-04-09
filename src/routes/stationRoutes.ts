import express from "express";
import { getStations, createStation, deleteStation, updateStation, getStationById } from "../controllers/stationController.js";

const router = express.Router();

router.get("/", getStations);
router.get("/:id", getStationById);
router.post("/", createStation);
router.patch("/:id", updateStation);
router.delete("/:id", deleteStation);

export default router;