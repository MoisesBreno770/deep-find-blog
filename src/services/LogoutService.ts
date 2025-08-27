import AppError from "../exceptions/AppError";
import UsersModel from "../models/Users";

class LogoutService {
    async handleLogout(refreshToken: string): Promise<boolean> {
        if (!refreshToken) {
            throw new AppError("Refresh token is required.", 400, "BAD_REQUEST");
        }

        const foundUser = await UsersModel.findOne({ refreshToken }).exec();

        if (!foundUser) {
            return true;
        }

        foundUser.refreshToken = '';
        await foundUser?.save();

        return true;
    }
}

export default new LogoutService();