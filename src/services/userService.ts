import { prisma } from "../lib/prisma.js";

export const addUser = async (name: string) => {
  if (!name || name.length > 15 || name.length < 3){
    throw new Error("Invalid user name");
  }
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
  data: { name?: string }
) => {
  if (!data || Object.keys(data).length === 0) {
    throw new Error("No data to update");
  }
  const user = await prisma.user.update({
    where: { id: userId },
    data: data
  });
  return user;
};
export const removeUser = async (id: number) => {
  const sessions = await prisma.session.findFirst({
    where: { id }
  });

  if (sessions) {
    throw new Error("Cannot delete user with sessions");
  }
  const user = await prisma.user.delete({
    where: { id }
  });
  return user;
};
export const getUserById = async (userId: number) => {
  const user = await prisma.user.findUnique({
    where: {id: userId}
  });
  return user;
};