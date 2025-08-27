import { RolesEnum } from "../../config/rolesList";

export interface CreateUserDTO {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    roles?: RolesEnum[];
}