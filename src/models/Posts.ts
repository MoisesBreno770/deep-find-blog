import mongoose, { Schema } from "mongoose";

const PostsSchema = new Schema({
    title: { type: String, required: true },
    caption: { type: String },
    mediaUrl: { type: String },
    author: { type: Schema.Types.ObjectId, ref: 'Users', required: true },
    comments: [{ type: Schema.Types.ObjectId, ref: 'Comments' }]
}, { timestamps: true });

const PostsModel = mongoose.model('Posts', PostsSchema);

export default PostsModel;