import type { ResultSetHeader } from "mysql2";
import type { CreateUserDTO, UpdateUserDTO } from "../types/user.type.js";
import type { CountRow, PaginatedResult, PaginationParams, UserListItem, UserProfileRow, UserRow } from "../types/userRow.type.js";
import pool from "../utils/db.js";

export const findAll = async ({
    page = 1,
    limit = 5
}: PaginationParams): Promise<PaginatedResult<UserListItem>> => {

    const offset = (page - 1) * limit;

    const [countRows] = await pool.query<CountRow[]>(
        "SELECT COUNT(*) AS total FROM users"
    );
    const total = Number(countRows[0]?.total ?? 0);

    const [rows] = await pool.query<UserListItem[]>(
        `
        SELECT id, email, role, created_at
        FROM users
        ORDER BY id DESC
        LIMIT ? OFFSET ?
        `,
        [limit, offset]
    );

    return {
        items: rows,
        pagination: {
            totalItems: total,
            totalPages: Math.ceil(total / limit),
            currentPage: page,
            limit
        }
    };
};

export const findByEmail = async (
    email: string
): Promise<UserRow | null> => {

    const [rows] = await pool.query<UserRow[]>(
        "SELECT * FROM users WHERE email = ? LIMIT 1",
        [email]
    );

    return rows[0] ?? null;
};

export const findById = async (
    id: number
): Promise<UserProfileRow | null> => {

    const [rows] = await pool.query<UserProfileRow[]>(
        `
        SELECT id, email, role, created_at
        FROM users
        WHERE id = ?
        LIMIT 1
        `,
        [id]
    );

    return rows[0] ?? null;
};

export const create = async (
    data: CreateUserDTO
): Promise<ResultSetHeader> => {

    const [result] = await pool.query<ResultSetHeader>(
        `
        INSERT INTO users (email, password, role)
        VALUES (?, ?, ?)
        `,
        [data.email, data.password, data.role]
    );

    return result;
};

export const update = async (
    id: number,
    data: UpdateUserDTO
): Promise<ResultSetHeader | null> => {

    const fields: string[] = [];
    const values: unknown[] = [];

    if (data.email !== undefined) {
        fields.push("email = ?");
        values.push(data.email);
    }

    if (data.password !== undefined) {
        fields.push("password = ?");
        values.push(data.password);
    }

    if (data.role !== undefined) {
        fields.push("role = ?");
        values.push(data.role);
    }

    // Không có dữ liệu cần cập nhật.
    if (fields.length === 0) {
        return null;
    }

    values.push(id);

    const [result] = await pool.query<ResultSetHeader>(
        `
        UPDATE users
        SET ${fields.join(", ")}
        WHERE id = ?
        `,
        values
    );

    return result;
};

export const deleteById = async (
    id: number
): Promise<ResultSetHeader> => {

    const [result] = await pool.query<ResultSetHeader>(
        "DELETE FROM users WHERE id = ?",
        [id]
    );

    return result;
};