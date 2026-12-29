import type { LoginDto, SignupDto } from "../dto/auth.js";
import type { AuthService, TokenData } from "../services/auth.js";
import type { UsersService } from "../services/users.js";

import type { Request, Response } from "express"

class AuthController {
    private authService: AuthService;
    private usersService: UsersService;
    private static readonly tokenCookieName = "refresh";

    constructor(authService: AuthService, usersService: UsersService ) {
        this.authService = authService;
        this.usersService = usersService;
    }

    private storeSession = async (res: Response, { token, expiresIn }: TokenData, userId: string) => {
        await this.authService.storeSession({ token, expiresIn }, userId)

        res.cookie(
            AuthController.tokenCookieName, 
            token, 
            { httpOnly: true, maxAge: expiresIn * 1000, sameSite: "lax" }
        );
    }

    signup = async (req: Request, res: Response) => {
        const { username, password, isOrganizer = false } = (req.body ?? {}) as SignupDto;
        
        const user = await this.usersService.getUserByUsername(username); 
        if (user) throw new Error("Invalid Credentials");

        const hashed = await this.authService.hash(password);
        const { id } = await this.usersService.addUser({ username, password: hashed, isOrganizer })

        const [access, refresh] = this.authService.getTokenPair(id);
        await this.storeSession(res, refresh, id);

        res.status(201).json({ token: access });
    }

    login = async (req: Request, res: Response) => {
        const { username, password } = (req.body ?? {}) as LoginDto;

        const user = await this.usersService.getUserByUsername(username); 
        const isValid = await this.authService.compare(password, user?.password);

        if (!user || !isValid) throw new Error("Invalid Credentials");

        const [access, refresh] = this.authService.getTokenPair(user.id);
        await this.storeSession(res, refresh, user.id);
        
        res.json({ token: access });
    }

    refresh = async (req: Request, res: Response) => {
        if (!(req.cookies && AuthController.tokenCookieName in req.cookies)) 
            throw new Error("Internal")

        const tokenCookie = req.cookies[AuthController.tokenCookieName];
        const session = await this.authService.getSession(tokenCookie);

        console.log(tokenCookie, session)

        if (!session || session.expiresAt < new Date()) {
            res.status(401).send()
            return;
        }

        const { userId } = session;
        const [access, refreshToken] = this.authService.getTokenPair(userId);
        await this.storeSession(res, refreshToken, userId);
        
        res.status(201).json({ token: access });
    }
}

export { AuthController }