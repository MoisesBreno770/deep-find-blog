import { NextFunction, Request, Response } from "express";
import UsersService from "../services/UsersService";

class UsersController {
    async createUser(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const userCreated = await UsersService.createUser(req.body);

            return void res.status(201).json({
                status: true,
                code: 'USER_CREATED_SUCESSFULLY',
                message: 'User created successfully!',
                data: userCreated,
            });

        } catch (error) {
            return next(error);
        }
    }

    async getUsers(_: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const users = await UsersService.findAllUsers();

            return void res.status(200).json({
                status: true,
                code: 'USERS_FETCHED_SUCESSFULLY',
                message: 'Users fetched sucessfully!',
                data: users
            });

        } catch (error) {
            return next(error);
        }
    }

    async getUserById(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const { id } = req.params;

            const user = await UsersService.findUserById(id);

            return void res.status(200).json({
                status: true,
                code: 'USER_FETCHED_SUCESSFULLY',
                message: 'User fetched sucessfully!',
                data: user
            });

        } catch (error) {
            return next(error);
        }
    }

    async updateUser(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const { id } = req.params;
            console.log(id);
            const userBody = req.body;

            const newUser = await UsersService.updateUser(userBody, id);

            return void res.status(200).json({
                status: true,
                code: 'USER_UPDATED_SUCESSFULLY',
                message:'User updated successfully!',
                data: newUser
            });

        } catch (error) {
            return next(error);
        }
    }

    async deleteUser(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const { id } = req.params;

            await UsersService.deleteUser(id);
            return void res.status(204).send();
        } catch (error) {
            return next(error);
        }
    }

}

export default new UsersController();