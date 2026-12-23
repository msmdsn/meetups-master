import { compare, hash } from "bcrypt";
import jwt from "jsonwebtoken";

class AuthService {
    private readonly saltRounds = 10;
    private readonly secretKey: string;
    private readonly dummyHash = "$2b$10$nOuIXOkuEGLiZyA.n546teZBbck2Kbxh/LwUqlhGAYlISIMlBJvFq";

    constructor(secretKey: string) {
        this.secretKey = secretKey;
    }

    hash = (password: string) => {
        return hash(password, this.saltRounds);
    }

    compare = (password: string, storedHash = this.dummyHash) => {
        return compare(password, storedHash)
    }

    getAccessToken = (id: string) => {
        return jwt.sign({ id }, this.secretKey, { expiresIn: '1h' });
    }
}

export { AuthService }