import type { Request, Response, NextFunction } from "express"
import { type ZodType, treeifyError } from "zod";

type ValidationTarget = "body" | "query";

export const withValidation = (schema: ZodType, targetField: ValidationTarget = "body") => {
    return (req: Request, res: Response, next: NextFunction) => {
        const result = schema.safeParse(req[targetField]);
        if (!result.success) {
            res.status(400).json(treeifyError(result.error));
            return;
        }
        
        req[targetField === "query" ? "validatedQuery" : targetField] = result.data;
        return next()
    } 
}
