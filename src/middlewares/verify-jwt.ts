import { NextFunction, Request, Response } from "express";
import AppError from "../exceptions/AppError";
import jwt from 'jsonwebtoken';
import UsersModel from "../models/Users";

const authenticateJwt = (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers['authorization']?.split(' ')[1];

    if (!token) {
        return next(new AppError('Token not provided', 401, 'TOKEN_NOT_PROVIDED'));
    }

    jwt.verify(token, process.env.ACCESS_TOKEN_API || '', async (err, decoded) => {
        if (err) {
            let errorMessage = 'Invalid token.';
            let statusCode = 401;
            let errorCode = 'INVALID_TOKEN';
            let expiredAt;

            if (err.name === 'TokenExpiredError') {
                errorMessage = 'Token expired.';
                errorCode = 'TOKEN_EXPIRED';
                expiredAt = (err as jwt.TokenExpiredError).expiredAt;
            }

            const appError = new AppError(errorMessage, statusCode, errorCode);

            if (expiredAt) {
                appError.expiredAt = expiredAt;
            }

            return next(appError);

        }

        if (decoded && typeof decoded !== 'string') {
            const userInfo = decoded.UserInfo;
            const foundUser = await UsersModel.findOne({ _id: userInfo.id });

            if (!foundUser || !foundUser.refreshToken) {
                return next(new AppError('User is logged out', 401, 'USER_LOGGED_OUT'));
            }

            req.user = userInfo;
            next();
        } else {
            return next(new AppError('Invalid token payload.', 401, 'INVALID_TOKEN_PAYLOAD'))
        }
    });
}

export default authenticateJwt;