export default class AppError extends Error {
    statusCode: number;
    code: string;
    isOperational: boolean;
    expiredAt?: Date; 

    constructor(message: string, statusCode: number, code: string, expiredAt?: Date) {
        super(message);
        this.statusCode = statusCode;
        this.code = code;
        this.isOperational = true; 
        this.expiredAt = expiredAt;

        Error.captureStackTrace(this, this.constructor);
    }
}
