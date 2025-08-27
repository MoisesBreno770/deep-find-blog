import { NextFunction, Request, Response } from "express";
import AppError from "../exceptions/AppError";
import mongoose from "mongoose";
import PostsModel from "../models/Posts";

const verifyOwnerPostShip = () => async (req: Request, res: Response, next: NextFunction) => {
    const userId = req.user?.id;
    const { postId } = req.params;

    if (!userId) {
        return next(new AppError("User not authenticated", 401, "USER_NOT_AUTHENTICATED"));
    }

    if (!postId) {
        return next(new AppError("Post ID is required.", 400, "POST_ID_MISSING"));
    }

    if (!mongoose.Types.ObjectId.isValid(postId)) {
        return next(new AppError("Invalid Post ID", 400, "BAD_REQUEST"));
    }

    if (req.user?.roles.includes('ADMIN')) {
        return next();
    }

    const userPost = await PostsModel.findById(postId);

    if (!userPost) {
        return next(new AppError("Post not found.", 404, "POST_NOT_FOUND"));
    }

    if (userPost.author.toString() !== userId) {
        return next(new AppError("Access denied: You can only access your own post.", 403, "ACCESS_DENIED"));
    }

    next();
};

export default verifyOwnerPostShip;
