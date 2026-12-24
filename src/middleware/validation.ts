import type { Request, Response, NextFunction } from "express"
import { type ZodType, treeifyError } from "zod";

type ValidationTarget = "body" | "params" | "query";

export const withValidation = (schema: ZodType, targetField: ValidationTarget = "body") => {
    return (req: Request, res: Response, next: NextFunction) => {
        const result = schema.safeParse(req[targetField]);
        if (result.success) {
            req[targetField] = result.data;
            return next()
        }

        res.status(400).json(treeifyError(result.error));
    } 
}
