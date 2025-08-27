import { NextFunction, Request, Response } from "express";
import AppError from "../exceptions/AppError";

const errorHandler = (err: AppError, _: Request, res: Response, next: NextFunction) => {
    console.error('Error details:', err);

    if (err.isOperational) {
        return res.status(err.statusCode).json({
            error: {
                success: false,
                code: err.code || "INTERNAL_SERVER_ERROR",
                message: err.message,
            },
        });
    }

    return res.status(500).json({
        error: {
            success: false,
            code: "INTERNAL_SERVER_ERROR",
            message: "An internal server error occurred.",
        },
    });
};

export default errorHandler;
