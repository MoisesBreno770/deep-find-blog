import { NextFunction, Request, Response } from "express";
import CommentsService from "../services/CommentsService";

class CommentsController {
    async createComment(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const { postId } = req.params;
            const { id } = req.user;
            const mediaUrl = req.file ? req.file.originalname : null;

            const comment = await CommentsService.createComment({ ...req.body, authorId: id, mediaUrl, postId });

            return void res.status(201).json({
                status: true,
                code: 'COMMENT_CREATED_SUCCESSFULLY',
                message: 'Comment created successfully.',
                data: comment
            });
        } catch (error) {
            return next(error);
        }
    }

    async getCommentsByPostId(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const { postId } = req.params;

            const comments = await CommentsService.findCommentsByPostId(postId);

            return void res.status(200).json({
                status: true,
                code: 'COMMENTS_FETCHED_SUCCESSFULLY',
                message: 'Comments fetched successfully.',
                data: comments
            });
        } catch (error) {
            return next(error);
        }
    }

    async getCommentById(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const { postId, commentId } = req.params;

            const comment = await CommentsService.findCommentById(postId, commentId);

            return void res.status(200).json({
                status: true,
                code: 'COMMENT_FETCHED_SUCCESSFULLY',
                message: 'Comment fetched successfully!',
                data: comment,
            });
        } catch (error) {
            return next(error);
        }
    }

    async updateComment(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const { postId, commentId } = req.params;
            const mediaUrl = req.file ? req.file.originalname : null;

            const newComment = await CommentsService.updateComment(postId, commentId, { mediaUrl, ...req.body });

            return void res.status(200).json({
                status: true,
                code: 'COMMENT_UPDATED_SUCCESSFULLY',
                message: 'Comment updated successfully.',
                data: newComment
            });

        } catch (error) {
            return next(error);
        }

    }

    async deleteComment(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const { postId, commentId } = req.params;

            await CommentsService.deleteComment(postId, commentId);

            return void res.status(204).send();
        } catch (error) {
            return next(error);
        }

    }
}

export default new CommentsController();