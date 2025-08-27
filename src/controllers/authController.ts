import { NextFunction, Request, Response } from "express";
import AuthService from "../services/AuthService";

class AuthController {
    async loginUser(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {

            const { email, password } = req.body;
            const { accessToken, refreshToken } = await AuthService.handleLogin(email, password);

            res.cookie('jwt', refreshToken, {
                httpOnly: true,
                sameSite: 'none',
                secure: true,
                maxAge: 24 * 60 * 60 * 1000
            });

            return void res.status(200).json({
                status: true,
                code: 'USER_LOGGED_IN',
                message: 'User logged in successfully',
                accessToken
            });
        } catch (error) {
            return next(error);
        }

    }
}

export default new AuthController();