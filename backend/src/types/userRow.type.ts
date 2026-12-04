//repository
import type { RowDataPacket } from "mysql2";
import { Role } from "./user.type.js";

export interface CountRow extends RowDataPacket {
    total: number;
}

export interface UserRow extends RowDataPacket {
    id: number;
    email: string;
    password: string;
    role: Role;
    created_at: Date;
    updated_at?: Date;
}

export interface UserListItem extends RowDataPacket {
    id: number;
    email: string;
    role: Role;
    created_at: Date;
}

export interface UserProfileRow extends RowDataPacket {
    id: number;
    email: string;
    role: Role;
    created_at: Date;
    updated_at?: Date;

}


export interface PaginationParams {
    page?: number;
    limit?: number;
}

export interface PaginatedResult<T> {
    items: T[];
    pagination: {
        totalItems: number;
        totalPages: number;
        currentPage: number;
        limit: number;
    };
}