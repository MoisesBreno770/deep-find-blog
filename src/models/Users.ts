import mongoose, { Schema } from "mongoose";
import rolesEnum from "../config/rolesList";

const UsersSchema = new Schema({
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    roles: {
        type: [String],
        enum: rolesEnum,
        default: "USER",
        required: true
    },
    password: { type: String, required: true },
    refreshToken: { type: String }
}, { timestamps: true });

const UsersModel = mongoose.model('Users', UsersSchema);

export default UsersModel;
