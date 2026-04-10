import { prisma } from "../lib/prisma.js";
import { NotFoundError, BadRequestError, ConflictError } from "../errors/errors.js";

export const addUser = async (name: string) => {
  const user = await prisma.user.create({
    data: { name }
  });
  return user;
};

export const getAllUsers = async () => {
  return prisma.user.findMany({
    orderBy: { id: "asc" }
  });
};

export const updateUser = async (
  userId: number,
  data: { name?: string | undefined}
) => {
  if (!data || Object.keys(data).length === 0) {
    throw new BadRequestError("No data to update");
  }
  const cleanData = Object.fromEntries(
    Object.entries(data).filter(([_, value]) => value !== undefined)
  );
  const user = await prisma.user.update({
    where: { id: userId },
    data: cleanData
  });
  return user;
};

export const removeUser = async (userId: number) => {
  const sessions = await prisma.session.findFirst({
    where: {id: userId }
  });

  if (sessions) {
    throw new ConflictError("Cannot delete user with sessions");
  }
  const user = await prisma.user.delete({
    where: { id: userId }
  });
  return user;
};

export const getUserById = async (userId: number) => {
  const user = await prisma.user.findUnique({
    where: { id: userId }
  });
  if (!user){
    throw new NotFoundError("User not found");
  }
  return user;
};