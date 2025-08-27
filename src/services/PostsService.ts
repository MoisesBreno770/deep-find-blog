import mongoose from "mongoose";
import AppError from "../exceptions/AppError";
import PostsModel from "../models/Posts";
import path from "path";
import CommentsModel from "../models/Comments";
import { CreatePostDTO } from "../interfaces/Posts/createDTOPost";
import { IPost } from "../interfaces/Posts/IPosts";

class PostsService {
    async createPost(postData: CreatePostDTO): Promise<IPost> {
        const { title, caption, mediaUrl, author } = postData;

        if (!title || !author) {
            throw new AppError('Title and author are required.', 400, 'BAD_REQUEST');
        }

        const post = await PostsModel.create({ title, caption, mediaUrl, author });

        return post;
    }

    async getPosts(): Promise<IPost[]> {
        const posts = await PostsModel.find().populate('comments').lean();

        if (posts.length === 0) {
            throw new AppError('Posts not found.', 404, 'POSTS_NOT_FOUND');
        }

        return posts;
    }

    async findPostById(id: string): Promise<IPost | null> {
        if (!mongoose.Types.ObjectId.isValid(id)) {
            throw new AppError('Invalid Post ID', 400, 'BAD_REQUEST');
        }

        const post = await PostsModel.findById(id).populate('comments');

        if (!post) {
            throw new AppError('Post not found.', 404, 'POST_NOT_FOUND');
        }

        return post;
    }

    async updatePost(id: string, postData: UpdatePostDTO): Promise<IPost | null> {
        if (!id) {
            throw new AppError('Post ID is required', 400, 'BAD_REQUEST');
        }

        if (!mongoose.Types.ObjectId.isValid(id)) {
            throw new AppError('Invalid Post ID', 400, 'BAD_REQUEST');
        }

        const post = await PostsModel.findById(id);

        if (!post) {
            throw new AppError('Post not found', 404, 'POST_NOT_FOUND');
        }

        if (postData.mediaUrl) {
            const fileName = path.basename(postData.mediaUrl);
            post.mediaUrl = `/uploads/${fileName}`;
        }
        Object.assign(post, postData);

        await post.save();

        return post;
    }

    async deletePost(id: string): Promise<void | null> {
        if (!id) {
            throw new AppError('Post ID is required', 400, 'BAD_REQUEST');
        }

        if (!mongoose.Types.ObjectId.isValid(id)) {
            throw new AppError('Invalid Post ID', 400, 'BAD_REQUEST');
        }

        const deletedPost = await PostsModel.findByIdAndDelete(id);

        if (!deletedPost) {
            throw new AppError('Post not found', 404, 'POST_NOT_FOUND');
        }

        await CommentsModel.deleteMany({ postId: id });
    }

}

export default new PostsService();