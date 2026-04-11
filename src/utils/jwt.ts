import jwt from "jsonwebtoken";
import type { Role } from "../schemas/userSchema.js";

export const generateToken = (user: {id: number, role: Role}) => {
    return jwt.sign(
        {userId: user.id, role: user.role},
        process.env.JWT_SECRET as string,
        { expiresIn: "1h" }
    );
};