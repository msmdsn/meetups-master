import type { Pool } from "pg";
import type { User } from "../models/user.js";

class UsersRepository {
    private readonly columns = ["id", "username", "password", "\"isOrganizer\""] as const;
    private pool: Pool;

    constructor(pool: Pool) {
        this.pool = pool;
    }

    async insert({ id, password, username, isOrganizer }: User) {
        const columnString = this.columns.join(",");

        const result = await this.pool.query<User>(`
            INSERT INTO Users (${columnString})
            VALUES (${this.columns.map((_, i) => `$${i + 1}`)})  
            RETURNING ${columnString}
        `, [id, username, password, isOrganizer])

        return result.rows[0];
    }

    async findBy(key: typeof this.columns[number], value: string) {
        if (!this.columns.includes(key)) return null;

        const result = await this.pool.query<User>(`
            SELECT ${this.columns.join(",")} from Users
            WHERE ${key} = $1
        `, [value]);

        return result.rows[0] || null;
    }
}

export { UsersRepository }