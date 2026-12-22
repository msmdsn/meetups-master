import type { Pool } from "pg";
import { Meetup } from "../models/meetup.js";

export class MeetupsRepository {
    private readonly columns = ["id", "title", "description", "tags", "datetime", "location"];
    private pool: Pool

    constructor(pool: Pool) {
        this.pool = pool;
    }

    async findAll() {
        const result = await this.pool.query<Meetup>(`
            SELECT ${this.columns} FROM Meetups 
        `);
        
        return result.rows;
    }

    async findById(id: string) {
        const result = await this.pool.query<Meetup>(`
            SELECT ${this.columns} FROM Meetups
            WHERE id = $1
        `, [id])

        return result.rows[0];    
    }

    async insert(meetup: Meetup) {
        const columnsString = this.columns.join(",");

        const result = await this.pool.query<Meetup>(`
            INSERT INTO Meetups (${columnsString})
            VALUES ($1, $2, $3, $4, $5, $6)
            RETURNING ${columnsString}
        `, [
            meetup.id, 
            meetup.title, 
            meetup.description, 
            meetup.tags, 
            meetup.datetime, 
            meetup.location
        ])

        return result.rows[0] || null;
    }

    async update({ id, title, description, tags, datetime, location }: Meetup) {
        const columns = this.columns.slice(1);
        const values = [title, description, tags, datetime, location]
        
        const result = await this.pool.query<Meetup>(`
            UPDATE Meetups 
            SET ${columns.map((col, i) => `${col} = $${i + 2}`).join(",")}
            WHERE id = $1
            RETURNING ${this.columns.join(",")}
        `, [id, ...values])

        return result.rows[0] || null;
    }

    async remove(id: string) {
        const result = await this.pool.query<Meetup>(`
            DELETE FROM Meetups
            WHERE id = $1
            RETURNING ${this.columns.join(",")}
        `, [id])

        return result.rowCount;   
    }
}