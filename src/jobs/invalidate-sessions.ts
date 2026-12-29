import { pool } from "../db-connection.js";

export const invalidateSessions = async () => {
    const { rowCount } = await pool.query(`
        DELETE FROM Sessions
        WHERE "expiresAt" < now()
    `)
    
    if (rowCount) {
        console.log(`Invalidated ${rowCount} expired sessions`);
    }
}