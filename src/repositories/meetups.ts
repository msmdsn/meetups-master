import type { Pool } from "pg";
import { Meetup } from "../models/meetup.js";
import type { MeetupFilters, MeetupSearch } from "../dto/meetup.js";

export class MeetupsRepository {
    private readonly columns = ["id", "title", "description", "tags", "datetime", "location", "\"organizerId\""] as const;
    private readonly filterColumns = this.columns.filter(col => col !== "id" && col !== "\"organizerId\"");
    private readonly multiValueColumns = ["tags"];
    private pool: Pool

    constructor(pool: Pool) {
        this.pool = pool;
    }

    async getAll() {
        const result = await this.pool.query<Meetup>(`
            SELECT ${this.columns} FROM Meetups
        `);
        
        return result.rows;
    }

    getFilterQuery(filters: MeetupFilters) {
        const validFilters = this.filterColumns.filter(col => col in filters);
        const params: unknown[] = []

        const conditions = validFilters.map(key => {
            const value = filters[key];
            const valueArray = Array.isArray(value) ? value : [value];
            
            const filtered = valueArray.filter(x => x != undefined); 
            if (!filtered.length) return;

            const placeholders = filtered
                .map((value) => {
                    params.push(value);
                    return `$${params.length}`;
                })
                .join(","); 

            if (this.multiValueColumns.includes(key))
                return `${key} && ARRAY[${placeholders}]`
            else
                return `${key} IN (${placeholders})`
        }).filter(Boolean)

        const query = conditions.length ? `
            WHERE ${conditions.join(" AND ")}
        ` : "";

        return [query, params] as const
    }

    async findAll({sort, pagination, ...filterOptions}: MeetupSearch) {
        const [filterQuery, filterParams] = this.getFilterQuery(filterOptions)
        
        const paginationQuery = pagination ? `
            LIMIT ${pagination.size}
            OFFSET ${pagination.page - 1} * ${pagination.size}
        ` : "";

        const sortQuery = sort ? `
            ORDER BY ${sort.by} ${sort.order}
        ` : ""

        const result = await this.pool.query<Meetup>(`
            SELECT ${this.columns} FROM Meetups
        `.concat(filterQuery, sortQuery, paginationQuery), filterParams);
        
        return result.rows;
    }

    async findById(id: string) {
        const result = await this.pool.query<Meetup>(`
            SELECT ${this.columns} FROM Meetups
            WHERE id = $1
        `, [id])

        return result.rows[0];    
    }

    async insert({ id, title, description, tags, datetime, location, organizerId }: Meetup) {
        const columnsString = this.columns.join(",");

        const result = await this.pool.query<Meetup>(`
            INSERT INTO Meetups (${columnsString})
            VALUES (${this.columns.map((_, i) => `$${i + 1}`)})
            RETURNING ${columnsString}
        `, [id, title, description, tags, datetime, location, organizerId])

        return result.rows[0] || null;
    }

    async update({ id, title, description, tags, datetime, location, organizerId }: Meetup) {
        const columns = this.columns.slice(1);
        const values = [title, description, tags, datetime, location, organizerId]
        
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