import 'reflect-metadata';
import 'dotenv/config';
import express, { Application, Request, Response } from 'express';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import cors from 'cors';
import errorHandler from './middlewares/errorHandler';
import userRoutes from './routes/UsersRoutes';
import corsOptions from './config/corsOptions';
import authRoutes from './routes/AuthRoutes';
import logoutRoutes from './routes/LogoutRoutes';
import postsRoutes from './routes/postsRoutes';

class App {
    public app: Application;

    constructor() {
        this.app = express();
        this.middleware();
        this.routes();
        this.errorHandler();
    }

    middleware() {
        this.app.use(express.json());
        this.app.use(express.urlencoded({ extended: true }));
        this.app.use(cookieParser());
        this.app.use(helmet());
        this.app.use(cors(corsOptions));
    }

    routes() {
        this.app.use('/users', userRoutes);
        this.app.use('/auth', authRoutes);
        this.app.use('/logout', logoutRoutes);
        this.app.use('/posts', postsRoutes); /* Os endpoints de comments se encontram nesse arquivo também. */
        this.app.use((req: Request, res: Response) => {
            console.warn(`404 - Not Found: ${req.method} ${req.originalUrl}`);
            return void res.status(404).json({
                status: false,
                code: 'PAGE_NOT_FOUND',
                message: 'Page not found.'
            });
        });
    }

    errorHandler() {
        this.app.use(errorHandler);
    }
}

export default new App().app;