import type { Request, Response } from "express";
import { addUser, removeUser, updateUser as updateUserService, getAllUsers } from "../services/userService.js";

export const getUsers = (req: Request, res: Response) => {
  const users = getAllUsers();
  res.json(users);
};

export const createUser = (req: Request, res: Response) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ error: "Name is required" });
  }

  const user = addUser(name);
  res.status(201).json(user);
};

export const deleteUser = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  try {
      removeUser(id);
      res.status(204).send();
    } catch (err) {
      res.status(404).json({ error: "User not found" });
    }
};

export const updateUser = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const data = req.body;
   try {
      const updated = updateUserService(id, data);
      res.json(updated);
    } catch (err) {
      res.status(404).json({ error: "User not found" });
  }
};

export const getUserById = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const station = getAllUsers().find(u => u.id === id);
  if (!station) {
    return res.status(404).json({ error: "User not found" });
  }
  res.json(station);
};