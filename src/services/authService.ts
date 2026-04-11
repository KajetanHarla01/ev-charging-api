import { getUserById } from "./userService.js";
import { generateToken } from "../utils/jwt.js";
import type { Role } from "../schemas/userSchema.js";

export const loginUser = async (userId: number) => {
  const user = await getUserById(userId);

  const token = generateToken({
    id: user.id,
    role: user.role as Role
  });

  return token;
};