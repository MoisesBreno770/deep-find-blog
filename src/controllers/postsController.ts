import { NextFunction, Request, Response } from "express";
import PostsService from "../services/PostsService";
import { elasticClient } from "../config/ElasticsearchClient";
import { SearchHit, SearchResponse } from "@elastic/elasticsearch/lib/api/types";

class PostsController {
    async createPost(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const mediaUrl = req.file?.originalname;
            const userId = req.user?.id;
            const postData = await PostsService.createPost({ ...req.body, mediaUrl, author: userId, });

            return void res.status(201).json({
                status: true,
                code: 'POST_CREATED_SUCCESSFULLY',
                message: 'Post created succesfully',
                data: postData
            });
        } catch (error) {
            return next(error);
        }

    }

    async getPosts(_: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const posts = await PostsService.getPosts();

            return void res.status(200).json({
                status: true,
                code: 'POSTS_FETCHED_SUCESSFULLY',
                message: 'Posts fetched successfully.',
                data: posts
            })
        } catch (error) {
            return next(error);
        }
    }

    async getPostById(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const { postId } = req.params;

            const post = await PostsService.findPostById(postId);

            return void res.status(200).json({
                status: true,
                code: 'POST_FETCHED_SUCCESSFULLY',
                message: 'Post fetched successfully.',
                data: post
            });
        } catch (error) {
            return next(error);
        }
    }

    async searchPosts(req: Request, res: Response, _: NextFunction): Promise<void> {
        try {
            const { query, author, startDate, endDate, from = 0, size = 10 } = req.query;

            const must: any[] = [];
            const filter: any[] = [];

            if (query) {
                must.push({
                    multi_match: {
                        query,
                        fields: ['title^3', 'caption^2', 'author', 'comments'],
                        operator: 'and',
                        fuzziness: 'AUTO',
                        boost: 1.0, 
                    }
                });
            }

            if (author) {
                filter.push({
                    term: { author: author }
                });
            }

            if (startDate || endDate) {
                filter.push({
                    range: {
                        createdAt: {
                            gte: startDate || '1970-01-01',
                            lte: endDate || 'now',
                            format: "yyyy-MM-dd||yyyy-MM-dd'T'HH:mm:ss.SSSZ",
                        }
                    }
                });
            }

            const result: SearchResponse<Post> = await elasticClient.search({
                index: 'posts',
                body: {
                    from: parseInt(from as string, 10),
                    size: parseInt(size as string, 10),
                    query: {
                        bool: {
                            must,
                            filter,
                        }
                    },
                }
            });

            const totalHits = result.hits.total;
            const totalHitsValue = typeof totalHits === 'number' ? totalHits : totalHits?.value;

            const hits = result.hits.hits.map((hit: SearchHit<Post>) => {
                const { _id, _source } = hit;
                return {
                    id: _id ?? 'unknown',
                    ...(_source || {}),
                };
            });

            res.json({
                totalHits: totalHitsValue,
                hits
            });

        } catch (error) {
            console.error('Error searching posts:', error);
            res.status(500).json({ message: 'Error searching posts' });
        }
    }

    async updatePost(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const { postId } = req.params;
            const mediaUrl = req.file ? req.file.path : null;

            const updatedPost = await PostsService.updatePost(postId, { ...req.body, mediaUrl });

            return void res.status(200).json({
                status: true,
                code: 'POST_UPDATED_SUCCESSFULLY',
                message: 'Post updated successfully.',
                data: updatedPost,
            });

        } catch (error) {
            return next(error);
        }
    }

    async deletePost(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const { postId } = req.params;

            await PostsService.deletePost(postId);

            return void res.status(204).send();
        } catch (error) {
            return next(error);
        }
    }

}

export default new PostsController();