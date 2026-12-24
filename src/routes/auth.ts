import { Router } from "express";
import { AuthController } from "../controllers/auth.js";
import { AuthService } from "../services/auth.js";
import { UsersService } from "../services/users.js";
import { UsersRepository } from "../repositories/users.js";
import { pool } from "../db-connection.js";
import { initAuth } from "../middleware/auth.js";
import { withValidation } from "../middleware/validation.js";
import { loginDtoSchema, signupDtoSchema } from "../dto/auth.js";


const jwtSecret = process.env.JWT_SECRET; 
if (!jwtSecret) 
    throw new Error("Missing JWT secret key")


const authService = new AuthService(jwtSecret);

const repository = new UsersRepository(pool);
const usersService = new UsersService(repository);

const controller = new AuthController(authService, usersService);

initAuth(usersService, jwtSecret);

export const authRouter = Router()
    .post("/login", withValidation(loginDtoSchema), controller.login)
    .post("/signup", withValidation(signupDtoSchema), controller.signup);