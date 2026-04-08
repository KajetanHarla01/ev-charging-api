import type { Request, Response } from "express";
import { addUser, removeUser, updateUser as updateUserService, getAllUsers, getUserById as getUserByIdService} from "../services/userService.js";

export const getUsers = async (req: Request, res: Response) => {
  const users = await getAllUsers();
  res.json(users);
};

export const createUser = async (req: Request, res: Response) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ error: "Name is required" });
  }

  const user = await addUser(name);
  res.status(201).json(user);
};

export const deleteUser = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  try {
      await removeUser(id);
      res.status(204).send();
    } catch (err) {
      res.status(404).json({ error: "User not found" });
    }
};

export const updateUser = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const data = req.body;
   try {
      const updated = await updateUserService(id, data);
      res.json(updated);
    } catch (err) {
      res.status(404).json({ error: "User not found" });
  }
};

export const getUserById = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const user = await getUserByIdService(id);
  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }
  res.json(user);
};