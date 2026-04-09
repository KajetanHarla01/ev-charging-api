import type { Request, Response } from "express";
import { createUserSchema, updateUserSchema, idParamSchema} from "../schemas/userSchema.js";
import { addUser, removeUser, updateUser as updateUserService, getAllUsers, getUserById as getUserByIdService} from "../services/userService.js";

export const getUsers = async (req: Request, res: Response) => {
  const users = await getAllUsers();
  res.json(users);
};

export const createUser = async (req: Request, res: Response) => {
  try {

    const parsed = createUserSchema.parse(req.body);
    const user = await addUser(parsed.name);
    res.status(201).json(user);

  } catch (err: any) {

    if (err.name === "ZodError") {
      return res.status(400).json({ error: "Invalid data" });
    }
    res.status(400).json({ error: err.message });

  }
};

export const deleteUser = async (req: Request, res: Response) => {
  try {

    const parsed = idParamSchema.parse(req.params);
    await removeUser(parsed.id);
    res.status(204).send();

  } catch (err: any){

    if (err.name === "ZodError") {
      return res.status(400).json({ error: "Invalid data" });
    }
    res.status(400).json({ error: err.message });

  }
};

export const updateUser = async (req: Request, res: Response) => {
  try {

    const parsed = updateUserSchema.parse(req.body);
    const parsedId = idParamSchema.parse(req.params);
    const updated = await updateUserService(parsedId.id, parsed);
    res.json(updated);
    
  } catch (err: any){

    if (err.name === "ZodError") {
      return res.status(400).json({ error: "Invalid data" });
    }
    res.status(400).json({ error: err.message });

  }
};

export const getUserById = async (req: Request, res: Response) => {
  try {

    const parsedId = idParamSchema.parse(req.params);
    const user = await getUserByIdService(parsedId.id);
    res.json(user);

  } catch (err: any){

    if (err.name === "ZodError") {
      return res.status(400).json({ error: "Invalid data" });
    }
    res.status(400).json({ error: err.message });

  }
};