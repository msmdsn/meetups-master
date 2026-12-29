import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import { AuthRepository } from "../repositories/auth.js";
import { Session } from "../models/session.js";

export interface TokenData {
    token: string;
    expiresIn: number;
}

class AuthService {
    private static readonly dummyHash = "$2b$10$nOuIXOkuEGLiZyA.n546teZBbck2Kbxh/LwUqlhGAYlISIMlBJvFq";
    private static readonly saltRounds = 10;
    private static readonly accessTokenLifetime = 20 * 60; //10min
    private static readonly refreshTokenLifetime = 10 * 24 * 60 * 60; //10d

    constructor(private repository: AuthRepository, private secretKey: string) {}

    hash = (string: string) => {
        return bcrypt.hash(string, AuthService.saltRounds);
    }

    compare = (string: string, storedHash = AuthService.dummyHash) => {
        return bcrypt.compare(string, storedHash)
    }

    getTokenPair = (id: string) => {
        const access = jwt.sign({ id }, this.secretKey, { expiresIn: AuthService.accessTokenLifetime });
        const refreshData: TokenData = {
            token: crypto.randomBytes(64).toBase64(),
            expiresIn: AuthService.refreshTokenLifetime
        }

        console.log({access, refreshData});
        return [access, refreshData] as const
    }

    storeSession = async ({ token, expiresIn }: TokenData, userId: string) => {
        const hashed = crypto.hash("sha-256", token);
        console.log("storeSession", hashed)

        const expiresAt = new Date();
        expiresAt.setSeconds(expiresAt.getSeconds() + expiresIn);

        const result = await this.repository.insert(new Session({ userId, token: hashed, expiresAt }))
        if (!result) throw new Error("Internal");

        return result;
    }

    getSession = (token: string) => {
        const hashed = crypto.hash("sha-256", token);
        console.log("getSession", hashed)

        return this.repository.findBy("token", hashed)
    }
}

export { AuthService }