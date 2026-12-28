import "express";
declare module "express" {
    interface Request {
        validatedQuery?: object;
    }
}