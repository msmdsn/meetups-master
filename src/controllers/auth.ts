import type { LoginDto, SignupDto } from "../dto/auth.js";
import type { AuthService } from "../services/auth.js";
import type { UsersService } from "../services/users.js";

import type { Request, Response } from "express"

class AuthController {
    private authService: AuthService;
    private usersService: UsersService;

    constructor(authService: AuthService, usersService: UsersService ) {
        this.authService = authService;
        this.usersService = usersService;
    }

    signup = async (req: Request, res: Response) => {
        const { username, password, isOrganizer = false } = (req.body ?? {}) as SignupDto;
        
        const user = await this.usersService.getUserByUsername(username); 
        if (user) throw new Error("Invalid Credentials");

        const hashed = await this.authService.hash(password);
        const { id } = await this.usersService.addUser({ username, password: hashed, isOrganizer })

        res.status(201).json({ token: this.authService.getAccessToken(id) });
    }

    login = async (req: Request, res: Response) => {
        const { username, password } = (req.body ?? {}) as LoginDto;

        const user = await this.usersService.getUserByUsername(username); 
        const isValid = await this.authService.compare(password, user?.password);

        if (!user || !isValid) throw new Error("Invalid Credentials");

        res.json({ token: this.authService.getAccessToken(user.id) });
    }
}

export { AuthController }