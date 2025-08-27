import { NextFunction, Request, Response } from "express";
import RolesEnum from "../config/rolesList";
import AppError from "../exceptions/AppError";

const verifyOwnerShip = (...allowedRoles: RolesEnum[]) => (req: Request, res: Response, next: NextFunction) => {
    const roles = req.user?.roles || [];

    if (!roles) {
        return next(new AppError("Access denied: No user or roles found.", 403, "NO_USER_OR_ROLES"));
    }

    const hasPermission = roles.some((role: RolesEnum) => allowedRoles.includes(role));

    if (!hasPermission) {
        return next(new AppError("Access denied: Insufficient permissions.", 401, "INSUFFICIENT_PERMISSIONS"));
    }

    return next();
}

export default verifyOwnerShip;