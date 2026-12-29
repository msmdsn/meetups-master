import type { Pool } from "pg";
import type { Session } from "../models/session.js";

class AuthRepository {
    private readonly columns = [`"userId"`, "token", `"expiresAt"`] as const;

    constructor(private pool: Pool) {}

    async insert({ userId, token, expiresAt }: Session) {
        const columnString = this.columns.join(",");

        const result = await this.pool.query<Session>(`
            INSERT INTO Sessions (${columnString})
            VALUES (${this.columns.map((_, i) => `$${i + 1}`)})  
            ON CONFLICT ("userId") DO
            UPDATE SET
                token = EXCLUDED.token,
                "expiresAt" = EXCLUDED."expiresAt"
            RETURNING ${columnString}
        `, [userId, token, expiresAt])

        return result.rows[0];
    }

    async findBy(key: typeof this.columns[number], value: string) {
        console.log(`${key}: ${value}`)
        if (!this.columns.includes(key)) return null;

        const result = await this.pool.query<Session>(`
            SELECT ${this.columns.join(",")} from Sessions
            WHERE ${key} = $1
        `, [value]);

        return result.rows[0] || null;
    }
}

export { AuthRepository }