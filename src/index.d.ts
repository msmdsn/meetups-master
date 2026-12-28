import "express";
import type { User as UserModel } from "./models/user.ts";

declare global {
    namespace Express {
        interface User extends Omit<UserModel, "password"> {};                 
        interface Request {
            validatedQuery?: object;
        }
    }
}