import type { SignupDto } from "../dto/auth.js";
import { User } from "../models/user.js";
import type { UsersRepository } from "../repositories/users.js";

class UsersService {
    private usersRepository: UsersRepository;
    
    constructor(repository: UsersRepository) {
        this.usersRepository = repository;
    }
    
    async addUser(dto: SignupDto) {
        const added = await this.usersRepository.insert(new User(dto));
        if (!added) throw new Error("Cannot Create");
        
        return added
    };

    getUser(id: string) {
        return this.usersRepository.findBy("id", id);
    }

    getUserByUsername(username: string) {
        return this.usersRepository.findBy("username", username);
    }

    async getUserPassword(id: string) {
        const user = await this.getUser(id);
        return user?.password || null;
    }
}

export { UsersService }