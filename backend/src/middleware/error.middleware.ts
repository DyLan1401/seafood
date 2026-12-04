import type { ErrorRequestHandler } from "express";

export const errorHandler: ErrorRequestHandler = (
    err,
    _req,
    res,
    next
) => {
    console.error("🔥 ERROR:", err);
    if (res.headersSent) {
        return next(err);
    }

    const statusCode =
        Number.isInteger(err.statusCode) &&
            err.statusCode >= 400 &&
            err.statusCode <= 599
            ? err.statusCode
            : 500;

    const message =
        statusCode === 500
            ? "Internal Server Error"
            : err.message || "Request failed";

    return res.status(statusCode).json({
        success: false,
        message,
        statusCode
    });
};