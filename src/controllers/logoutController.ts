import { NextFunction, Request, Response } from "express";
import LogoutService from "../services/LogoutService";

class LogoutController {
    async handleLogout(req: Request, res: Response, next: NextFunction): Promise<void> {
        const refreshToken = req.cookies?.jwt;

        try {
            await LogoutService.handleLogout(refreshToken);

            res.clearCookie('jwt', {
                httpOnly: true,
                sameSite: 'none',
                secure: true,
                maxAge: 0,
            });

            return void res.status(200).json({
                status: true,
                code: 'USER_LOGGED_OUT_SUCCESSFULLY',
                message: "User logged out successfully!",
            });
        } catch (error) {
            return next(error);
        }
    }
}

export default new LogoutController();