import type { RequestHandler } from "express";
import { CustomError } from "./custom-error.js";

export const notFoundHandler: RequestHandler = (
    req,
    _res,
    next
) => {
    next(
        new CustomError(
            `Resource not found: ${req.method} ${req.originalUrl}`,
            404
        )
    );
};