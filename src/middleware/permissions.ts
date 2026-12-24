import type { Request, Response, NextFunction } from "express"

export const withWritePermissions = ({ user }: Request, res: Response, next: NextFunction) => {
    if (user && "isOrganizer" in user && user.isOrganizer) 
        return next();
    
    res.status(403).send("Forbidden"); 
}