import { randomUUIDv7 as uuid } from "crypto";
import type { SignupDto } from "../dto/auth.js";

class User {
    id: string;
    username: string;
    password: string;
    isOrganizer?: boolean;

    constructor({ username, password, isOrganizer = false }: SignupDto, id?: string) {
        this.id = id ?? uuid();
        this.username = username;
        this.password = password;
        this.isOrganizer = isOrganizer;        
    }
}

export { User }