import type { User } from "../models/user.js";

let users: User[] = [];

export const addUser = (name: string) => {
  const user: User = {
    id: users.length + 1,
    name: name
  };
  users.push(user);
  return user;
};
export const getAllUsers = () => {
  return users;
};
export const updateUser = (
    userId: number, 
    data: {name: string}
) => {
    const user = users.find(u => u.id === userId);
    if (!user) throw new Error("User not found");
    
    if (data.name !== undefined) user.name = data.name;

    return user;
};
export const removeUser = (userId: number) => {
  users = users.filter(u => u.id !== userId);
  return true;
};