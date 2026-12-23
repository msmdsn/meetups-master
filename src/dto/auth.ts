import type { User } from "../models/user.js";

export type SignupDto = Omit<User, "id">
export type LoginDto = Pick<SignupDto, "username" | "password">;
