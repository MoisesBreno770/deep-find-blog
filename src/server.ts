import mongoose from "mongoose";
import PostIndexService from "./services/PostIndexService";
import connectDB from "./database/initDB";
import app from './index';
import { elasticClient } from "./config/ElasticsearchClient";

connectDB();

const PORT = process.env.PORT || 3000;

mongoose.connection.once('open', async () => {
    console.log('Connected to MongoDB');

    try {
        console.log('Checking if "posts" index exists in Elasticsearch...');

        const exists = await elasticClient.indices.exists({ index: 'posts' });

        if (!exists) {
            console.log('"posts" index does not exist, creating...');
            await elasticClient.indices.create({
                index: 'posts',
                body: {
                    mappings: {
                        properties: {
                            title: { type: 'text' },
                            caption: { type: 'text' },
                            mediaUrl: { type: 'keyword' },
                            author: { type: 'keyword' },
                            comments: { type: 'keyword' },
                            createdAt: { type: 'date' },
                            updatedAt: { type: 'date' }
                        }
                    }
                }
            });
            console.log('"posts" index created in Elasticsearch');
        } else {
            console.log('"posts" index already exists');
        }

        console.log('Indexing all posts...');
        await PostIndexService.indexAllPosts();
        console.log('Posts indexed in Elasticsearch');
    } catch (error) {
        console.error('Error setting up Elasticsearch:', error);
    }

    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
});