import mongoose from "mongoose";
import AppError from "../exceptions/AppError";
import CommentsModel from "../models/Comments";
import PostsModel from "../models/Posts";
import { IComment } from "../interfaces/Comments/IComments";

class CommentsService {
    async createComment(commentData: CreateCommentDTO): Promise<IComment> {
        const { text, authorId, mediaUrl, postId } = commentData;

        if (!mongoose.Types.ObjectId.isValid(postId)) {
            throw new AppError('Invalid Post ID', 400, 'BAD_REQUEST');
        }

        if (!text || !authorId || !postId) {
            throw new AppError('Text, Author ID and Post ID are required', 400, 'BAD_REQUEST');
        }

        const post = await PostsModel.findById(postId);

        if (!post) {
            throw new AppError('Post not found', 404, 'POST_NOT_FOUND');
        }

        const comment = await CommentsModel.create({ text, authorId, mediaUrl, postId: post._id });

        post.comments.push(comment._id);
        await post.save();

        return comment;
    }

    async findCommentsByPostId(postId: string): Promise<IComment[] | null> {
        if (!mongoose.Types.ObjectId.isValid(postId)) {
            throw new AppError('Invalid Post ID', 400, 'BAD_REQUEST');
        }

        const post = await PostsModel.findById(postId);
        if (!post) {
            throw new AppError('Post not found', 404, 'POST_NOT_FOUND');
        }

        const comments = await CommentsModel.find({ postId }).populate('authorId', 'name');

        return comments;
    }

    async findCommentById(postId: string, commentId: string): Promise<IComment | null> {
        if (
            !mongoose.Types.ObjectId.isValid(postId) ||
            !mongoose.Types.ObjectId.isValid(commentId)
        ) {
            throw new AppError('Invalid Post ID or Comment ID', 400, 'BAD_REQUEST');
        }

        const post = await PostsModel.findById(postId);
        if (!post) {
            throw new AppError('Post not found', 404, 'POST_NOT_FOUND');
        }

        const comment = await CommentsModel.findOne({
            _id: commentId,
            postId: postId,
        }).populate('authorId', 'name');

        if (!comment) {
            throw new AppError('Comment not found for this post', 404, 'COMMENT_NOT_FOUND');
        }

        return comment;
    }

    async updateComment(postId: string, commentId: string, updateData: UpdateDTOComment): Promise<IComment | null> {
        if (
            !mongoose.Types.ObjectId.isValid(postId) ||
            !mongoose.Types.ObjectId.isValid(commentId)
        ) {
            throw new AppError('Invalid Post ID or Comment ID', 400, 'BAD_REQUEST');
        }

        const post = await PostsModel.findById(postId);
        if (!post) {
            throw new AppError('Post not found', 404, 'POST_NOT_FOUND');
        }

        const comment = await CommentsModel.findOne({
            _id: commentId,
            postId: postId,
        });

        if (!comment) {
            throw new AppError('Comment not found for this post', 404, 'COMMENT_NOT_FOUND');
        }

        if (updateData.text !== undefined) {
            comment.text = updateData.text;
        }

        if (updateData.mediaUrl !== undefined) {
            comment.mediaUrl = updateData.mediaUrl;
        }

        await comment.save();

        return comment;
    }

    async deleteComment(postId: string, commentId: string): Promise<void | null> {
        if (
            !mongoose.Types.ObjectId.isValid(postId) ||
            !mongoose.Types.ObjectId.isValid(commentId)
        ) {
            throw new AppError('Invalid Post ID or Comment ID', 400, 'BAD_REQUEST');
        }

        const post = await PostsModel.findById(postId);
        if (!post) {
            throw new AppError('Post not found', 404, 'POST_NOT_FOUND');
        }

        const comment = await CommentsModel.findOne({
            _id: commentId,
            postId: postId,
        });

        if (!comment) {
            throw new AppError('Comment not found for this post', 404, 'COMMENT_NOT_FOUND');
        }

        await CommentsModel.deleteOne({ _id: commentId });

        post.comments = post.comments.filter(
            (c: mongoose.Types.ObjectId) => !c.equals(commentId)
        );
        await post.save();
    }

}

export default new CommentsService();