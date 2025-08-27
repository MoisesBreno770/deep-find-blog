import { CorsOptions } from "cors";
import allowedOrigins from "./allowedOrigins";
import AppError from "../exceptions/AppError";

const corsOptions: CorsOptions = {
    origin: (origin: string | undefined, callback: (err: Error | null, allow?: boolean) => void): void => {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new AppError('Not allowed by CORS', 403, 'NOT_ALLOWED_CORS'), false);
        }
    },
    optionsSuccessStatus: 200
};

export default corsOptions;