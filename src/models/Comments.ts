import mongoose, { Schema } from "mongoose";

const CommentsSchema = new Schema({
    text: { type: String, required: true },
    authorId: { type: Schema.Types.ObjectId, ref: 'Users', required: true },
    mediaUrl: { type: String },
    postId: { type: Schema.Types.ObjectId, ref: 'Posts', required: true }
}, { timestamps: true });

const CommentsModel = mongoose.model('Comments', CommentsSchema);

export default CommentsModel;