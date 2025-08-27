import PostsModel from '../models/Posts';
import { elasticClient } from '../config/ElasticsearchClient';

class PostIndexService {
    async indexAllPosts() {
        try {
            const posts = await PostsModel.find()
                .populate('author', '_id name')
                .populate('comments');

            for (const post of posts) {
                await elasticClient.index({
                    index: 'posts',
                    id: post._id.toString(),
                    document: {
                        title: post.title,
                        caption: post.caption,
                        mediaUrl: post.mediaUrl,
                        author: post.author
                            ? typeof post.author === 'object'
                                ? post.author._id.toString()
                                : post.author
                            : null,
                        comments: post.comments
                            ? post.comments.map((c: any) => c._id.toString())
                            : [],
                        createdAt: post.createdAt,
                        updatedAt: post.updatedAt
                    }
                });
            }

            await elasticClient.indices.refresh({ index: 'posts' });

            console.log('All posts have been indexed in Elasticsearch!');
        } catch (error) {
            console.error('Error indexing posts in Elasticsearch:', error);
        }
    }
}

export default new PostIndexService();
