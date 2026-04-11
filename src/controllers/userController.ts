import type { Request, Response } from "express";
import { createUserSchema, updateUserSchema, idParamSchema} from "../schemas/userSchema.js";
import { addUser, removeUser, updateUser as updateUserService, getAllUsers, getUserById as getUserByIdService} from "../services/userService.js";

export const getUsers = async (req: Request, res: Response) => {
  const users = await getAllUsers();
  res.json(users);
};

export const createUser = async (req: Request, res: Response, next: any) => {
  try {

    const parsed = createUserSchema.parse(req.body);
    const user = await addUser(parsed.name, parsed.role);
    res.status(201).json(user);

  } catch (err){
    next(err);
  }
};

export const deleteUser = async (req: Request, res: Response, next: any) => {
  try {

    const parsed = idParamSchema.parse(req.params);
    await removeUser(parsed.id);
    res.status(204).send();

  } catch (err){
    next(err);
  }
};

export const updateUser = async (req: Request, res: Response, next: any) => {
  try {

    const parsed = updateUserSchema.parse(req.body);
    const parsedId = idParamSchema.parse(req.params);
    const updated = await updateUserService(parsedId.id, parsed);
    res.json(updated);
    
  } catch (err){
    next(err);
  }
};

export const getUserById = async (req: Request, res: Response, next: any) => {
  try {

    const parsedId = idParamSchema.parse(req.params);
    const user = await getUserByIdService(parsedId.id);
    res.json(user);

  } catch (err){
    next(err);
  }
};