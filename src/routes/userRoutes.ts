import express from "express";
import { requireRole } from "../middleware/requireRole.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { getUserById, getUsers, deleteUser, updateUser, createUser } from "../controllers/userController.js";
import { requireOwnership } from "../middleware/requireOwnership.js";

const router = express.Router();

router.get("/", authMiddleware, requireRole("ADMIN"), getUsers);
router.get("/:id", authMiddleware, requireOwnership((req) => Number(req.params.id)), getUserById);
router.post("/", createUser);
router.patch("/:id", authMiddleware, requireOwnership((req) => Number(req.params.id)), updateUser);
router.delete("/:id", authMiddleware, requireOwnership((req) => Number(req.params.id)), deleteUser);

export default router;