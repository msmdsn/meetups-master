import type { NextFunction, Request, Response } from "express";

// IMPROVE: use custom error classes
export function errorHandler(error: Error, _: Request, res: Response, _next: NextFunction) {
    res.status(500).json({
        status: "error", 
        message: error.message || "Internal Server Error" 
    });
}