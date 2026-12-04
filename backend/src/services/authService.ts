import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { getJwtSecret } from "../config/jwt.js"

import * as UserRepository from "../repositories/auth.repository.js";
import { Role, type CreateUserDTO, type UpdateUserDTO } from "../types/user.type.js";
import type { PaginationParams, UserProfileRow } from "../types/userRow.type.js";

import { CustomError } from "../middleware/custom-error.js";

//
export const userList = ({
    page = 1,
    limit = 5
}: PaginationParams) => {

    return UserRepository.findAll({ page, limit });
};

//
export const userDetail = async (
    id: number
): Promise<UserProfileRow> => {

    //check id
    if (!Number.isSafeInteger(id) || id <= 0) {
        throw new CustomError("ID user không hợp lệ", 404);
    }

    //call repository
    const user = await UserRepository.findById(id);

    //check user
    if (!user) {
        throw new CustomError("User không tồn tại trong hệ thống", 404);
    }

    //return user
    return user;
};

//
export const deleteUser = async (id: number): Promise<boolean> => {

    //check id
    if (!Number.isSafeInteger(id) || id <= 0) {
        throw new CustomError("ID user không hợp lệ", 404);
    }

    //call repository
    const result = await UserRepository.deleteById(id);

    //check result 
    if (result.affectedRows === 0) {
        throw new CustomError("User không tồn tại trong hệ thống", 404);
    }

    return true;
};

//
export const updateUser = async (
    id: number,
    { email, password, role }: UpdateUserDTO
): Promise<UserProfileRow> => {

    //check user 
    const user = await UserRepository.findById(id);
    if (!user) {
        throw new CustomError("User không tồn tại trong hệ thống", 404);
    }

    // Kiểm tra email trùng với tài khoản khác.
    if (email !== undefined && email !== user.email) {

        const existingUser = await UserRepository.findByEmail(email);
        if (existingUser && existingUser.id !== id) {
            throw new CustomError("Email đã tồn tại trong hệ thống", 409);
        }
    }

    //nothing 
    if (
        email === undefined &&
        password === undefined &&
        role === undefined
    ) {
        return user;
    }

    //hash passowrd
    const passwordHash = password
        ? await bcrypt.hash(password, 10)
        : undefined;

    //call
    const result = await UserRepository.update(id, {
        email,
        password: passwordHash,
        role
    });

    //check data
    if (!result) {
        throw new CustomError("Không có dữ liệu cần cập nhật", 400);
    }

    //call
    const updatedUser = await UserRepository.findById(id);

    //check after update
    if (!updatedUser) {
        throw new CustomError("Không tìm thấy user sau khi cập nhật", 404);
    }

    //return
    return updatedUser;
};

//
export const Login = async (
    email: string,
    password: string
) => {

    //tìm user by email
    const user = await UserRepository.findByEmail(email);

    //empty return 400
    if (email === "" || password === "") {
        throw new CustomError("thông tin chưa được nhập", 400);
    }
    //email don't exist return 401
    if (!user) {
        throw new CustomError("Tài khoản không tồn tại", 401);
    }
    // compare password
    const isMatch = await bcrypt.compare(password, user.password);

    //password wrong
    if (!isMatch) {
        throw new CustomError("Mật khẩu không chính xác", 401);
    }

    //tạo token
    const token = jwt.sign(
        {
            id: user.id,
            email: user.email,
            role: user.role
        },
        getJwtSecret(),
        {
            expiresIn: "7d"
        }
    );

    //return
    return {
        token,
        user: {
            id: user.id,
            email: user.email,
            role: user.role
        }
    };
};

//
export const register = async ({
    email,
    password
}: Pick<CreateUserDTO, "email" | "password">) => {

    //check email
    const existingUser = await UserRepository.findByEmail(email);
    if (existingUser) {
        throw new CustomError("Email đã tồn tại trong hệ thống", 409);
    }

    //hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    //call
    const result = await UserRepository.create({
        email,
        password: hashedPassword,
        role: Role.USER
    });

    //check success
    if (result.affectedRows !== 1) {
        throw new CustomError("create user failed", 404);
    }

    //return
    return {
        id: result.insertId,
        email,
        role: Role.USER
    };
};