import AppError from "../exceptions/AppError";
import UsersModel from "../models/Users";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

class AuthService {
    async handleLogin(email: string, password: string): Promise<{ accessToken: string; refreshToken: string }> {
        if (!email || !password) {
            throw new AppError('Email and password are required.', 400, 'BAD_REQUEST');
        }

        const user = await UsersModel.findOne({ email });

        if (!user) {
            throw new AppError('User not found.', 400, 'USER_NOT_FOUND');
        }

        const match = await bcrypt.compare(password, user.password);

        if (!match) {
            throw new AppError('Incorrect password', 400, 'INCORRECT_PASSWORD');
        }

        const accessTokenSecret = process.env.ACCESS_TOKEN_API;
        const refreshTokenSecret = process.env.REFRESH_TOKEN_API;

        if (!accessTokenSecret || !refreshTokenSecret) {
            throw new Error("Missing JWT secret in environment variables.");
        }

        const accessToken = jwt.sign({
            UserInfo: { id: user.id, email, roles: user.roles }
        },
            accessTokenSecret, { expiresIn: '30m' }
        );

        const refreshToken = jwt.sign({
            id: user.id, email
        },
            refreshTokenSecret, { expiresIn: '1d' }
        );

        user.refreshToken = refreshToken

        await user.save();

        return { accessToken, refreshToken };
    }
}

export default new AuthService();