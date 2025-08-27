import mongoose from "mongoose";
import RolesEnum from "../config/rolesList";
import AppError from "../exceptions/AppError";
import UsersModel from "../models/Users";
import bcrypt from 'bcrypt';
import validator from 'validator';
import { CreateUserDTO } from "../interfaces/Users/createUserDTO";
import { UpdateUserDTO } from "../interfaces/Users/updateUserDTO";
import { IUser } from "../interfaces/Users/IUser";

class UsersService {
    async createUser(userData: CreateUserDTO): Promise<IUser> {
        const { firstName, lastName, email, roles, password } = userData;

        if (!firstName || !lastName || !email || !password) {
            throw new AppError('First name, last name, email and password are required', 400, 'BAD_REQUEST');
        }

        const existingEmail = await this.checkDuplicateEmail(email);

        if (existingEmail) {
            throw new AppError('Email already exists!', 409, 'EMAIL_EXISTS');
        }

        if (password.length < 6) {
            throw new AppError('assword must be at least 6 characters.', 400, 'WEEK_PASSWORD')
        }

        if (roles) {
            this.validateRoles(roles);
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = { firstName, lastName, email, roles, password: hashedPassword };

        const createUser = await UsersModel.create(newUser);

        const { password: _, ...userCreated } = createUser.toObject();

        return userCreated;
    }

    async findAllUsers(): Promise<IUser[]> {
        const users = await UsersModel.find().lean();

        if (users.length === 0) {
            throw new AppError('Users not found!', 404, 'USERS_NOT_FOUND');
        }

        return users.map(({ password, ...rest }) => rest);
    }

    async findUserById(id: string): Promise<IUser | null> {
        const user = await UsersModel.findById(id).lean();

        if (!user) {
            throw new AppError('User not found.', 404, 'USER_NOT_FOUND');
        }

        const { password, ...rest } = user;

        return rest;
    }

    async updateUser(userData: UpdateUserDTO, id: string): Promise<IUser | null> {
        if (!id) {
            throw new AppError("User ID is required.", 400, "BAD_REQUEST");
        }

        if (!mongoose.Types.ObjectId.isValid(id)) {
            throw new AppError("Invalid User ID.", 400, "INVALID_ID");
        }


        const user = await UsersModel.findById(id);
        if (!user) {
            throw new AppError("User not found.", 404, "USER_NOT_FOUND");
        }

        if (userData.email) {
            if (!validator.isEmail(userData.email)) {
                throw new AppError("Invalid email format!", 400, "INVALID_EMAIL");
            }

            const existingEmail = await UsersModel.findOne({ email: userData.email });
            if (existingEmail && existingEmail._id.toString() !== id) {
                throw new AppError("Email already exists!", 409, "EMAIL_EXISTS");
            }
        }

        if (userData.roles) {
            this.validateRoles(userData.roles);
        }

        if (userData.password && userData.password.length < 6) {
            throw new AppError("Password must be at least 6 characters long.", 400, "WEAK_PASSWORD");
        }

        Object.assign(user, userData);

        if (userData.password) {
            user.password = await bcrypt.hash(userData.password, 10);
        }

        const result = await user.save();
        const { password: _, ...updatedUser } = result.toObject();

        return updatedUser;
    }


    async deleteUser(id: string): Promise<void | null> {
        if (!id) {
            throw new AppError("User ID is required.", 400, "BAD_REQUEST");
        }

        if (!mongoose.isValidObjectId(id)) {
            throw new AppError("Invalid User ID.", 400, "INVALID_ID");
        }

        const result = await UsersModel.deleteOne({ _id: id });
        if (result.deletedCount === 0) {
            throw new AppError("User not found.", 404, "USER_NOT_FOUND");
        }
    }

    async checkDuplicateEmail(email: string): Promise<IUser | null> {
        return await UsersModel.findOne({ email }).lean();
    }

    private validateRoles(roles: RolesEnum[]): void {
        if (!Array.isArray(roles)) {
            throw new AppError("The 'roles' parameter must be an array.", 400, "INVALID_ROLES_TYPE");
        }

        if (roles.length === 0) {
            throw new AppError("The 'roles' array must not be empty.", 400, "EMPTY_ROLES");
        }

        const rolesArray = Object.values(RolesEnum);
        const invalidRoles = roles.filter((role: RolesEnum) => !rolesArray.includes(role));

        if (invalidRoles.length > 0) {
            throw new AppError(`Invalid roles: ${invalidRoles.join(', ')}`, 400, "INVALID_ROLE_VALUE");
        }
    }

}

export default new UsersService();