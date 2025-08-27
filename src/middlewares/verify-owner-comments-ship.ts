import { NextFunction, Request, Response } from "express";
import AppError from "../exceptions/AppError";
import mongoose from "mongoose";
import PostsModel from "../models/Posts";
import CommentsModel from "../models/Comments";

const verifyOwnerCommentsShip = () => async (req: Request, res: Response, next: NextFunction) => {
    const userId = req.user?.id;
    const { postId, commentId } = req.params;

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

    const userPost = await PostsModel.findById(postId).populate('author');

    if (!userPost) {
        return next(new AppError("Post not found.", 404, "POST_NOT_FOUND"));
    }

    if (userPost.author._id.toString() === userId) {
        return next();
    }

    if (commentId) {
        if (!mongoose.Types.ObjectId.isValid(commentId)) {
            return next(new AppError("Invalid Comment ID", 400, "BAD_REQUEST"));
        }

        const userComment = await CommentsModel.findById(commentId).populate('authorId');

        if (!userComment) {
            return next(new AppError("Comment not found.", 404, "COMMENT_NOT_FOUND"));
        }

        if (userComment.authorId._id.toString() === userId) {
            return next();
        }
    }

    return next(new AppError("Access denied: You are not authorized to access this resource.", 403, "ACCESS_DENIED"));
};

export default verifyOwnerCommentsShip;
