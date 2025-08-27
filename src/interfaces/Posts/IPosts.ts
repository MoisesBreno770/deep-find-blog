import { Types } from "mongoose";
import { IUser } from "../Users/IUser";

export interface IPost {
    _id: Types.ObjectId;
    title: string;
    caption?: string | null;
    mediaUrl?: string | null;
    author: IUser["_id"];
    comments: Types.ObjectId[];
    createdAt: Date;
    updatedAt: Date;
}