import type { Request, Response, NextFunction } from "express";
import { z } from "zod";
import { CustomError } from "./custom-error.js";

export const validateMiddleware = (
    schema: z.ZodType
) => {
    return (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {

        const result = schema.safeParse(req.body);
        if (!result.success) {
            return next(new CustomError("Invalid request body", 400))
        }
        req.body = result.data

        next();
    };
}