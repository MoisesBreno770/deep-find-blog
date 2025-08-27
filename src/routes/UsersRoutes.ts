import { Router } from 'express';
import UsersController from '../controllers/usersController';
import authenticateJwt from '../middlewares/verify-jwt';
import verifyOwnerShip from '../middlewares/verify-owner-ship';
import RolesEnum from '../config/rolesList';

const userRoutes = Router();

userRoutes.route('/')
    .post(UsersController.createUser)
    .get(authenticateJwt, verifyOwnerShip(RolesEnum.ADMIN), UsersController.getUsers);

userRoutes.route('/:id')
    .get(authenticateJwt, verifyOwnerShip(RolesEnum.ADMIN), UsersController.getUserById)
    .put(authenticateJwt, verifyOwnerShip(RolesEnum.ADMIN), UsersController.updateUser)
    .delete(authenticateJwt, verifyOwnerShip(RolesEnum.ADMIN), UsersController.deleteUser) /* ISSO MESMO */

export default userRoutes;