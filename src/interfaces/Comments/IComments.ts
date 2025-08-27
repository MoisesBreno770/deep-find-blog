import { Types } from "mongoose";
import { IUser } from "../Users/IUser";
import { IPost } from "../Posts/IPosts";

export interface IComment {
    _id: Types.ObjectId;
    text: string;
    authorId: IUser["_id"];
    mediaUrl?: string | null;
    postId: IPost["_id"];
    createdAt: Date;
    updatedAt: Date;
}
