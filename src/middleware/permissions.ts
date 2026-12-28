import type { Request, Response, NextFunction } from "express"
import type { MeetupsService } from "../services/meetups.js";

export const withWritePermissions = ({ user }: Request, res: Response, next: NextFunction) => {
    if (user && "isOrganizer" in user && user.isOrganizer) 
        return next();
    
    res.status(403).send("Forbidden"); 
}

export const withOwnership = (meetupsService: MeetupsService) => 
    async ({ user, params }: Request<{ id: string }>, res: Response, next: NextFunction) => {
        if (user && await meetupsService.checkOwnership({ meetupId: params.id, userId: user.id })) 
            return next();
        
        res.status(403).send("Forbidden"); 
    }