import { RolesEnum } from "../../config/rolesList";

export interface UpdateUserDTO {
    firstName?: string;
    lastName?: string;
    email?: string;
    password?: string;
    roles?: RolesEnum[];
}