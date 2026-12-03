import { SetMetadata } from "@nestjs/common";

export enum Role {
    PASSENGER = 'P',
    DRIVER = 'D',
    SUPERVISOR = 'S',
    ADMIN = 'A',
    ANY = '*'
}

export const ALLOWED_ROLES = 'allowedRoles';
export const AllowedRoles = (...Roles : Role[]) => SetMetadata(ALLOWED_ROLES, Roles); 