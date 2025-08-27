import { Types } from "mongoose";
import { RolesEnum } from "../../config/rolesList";

export interface IUser {
    _id: Types.ObjectId;
    firstName: string;
    lastName: string;
    email: string;
    roles: RolesEnum[];
    password?: string;
    refreshToken?: string | null;
    __v?: number;
    createdAt: Date;
    updatedAt: Date;
    URL?: string;
    alinkColor?: string;
}