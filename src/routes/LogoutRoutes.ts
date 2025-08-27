import { Router } from 'express';
import logoutController from '../controllers/logoutController';

const logoutRoutes = Router();

logoutRoutes.route('/').post(logoutController.handleLogout);

export default logoutRoutes;