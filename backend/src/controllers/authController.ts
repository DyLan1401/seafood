import * as authService from "../services/authService.js";
import type { Request, Response, NextFunction } from "express";
import { Role } from "../types/user.type.js";

export const userList = async (
    req: Request<{}, {}, {}, { page?: string; limit?: string }>,
    res: Response,
    next: NextFunction
) => {
    try {
        //get query
        const { page, limit } = req.query;

        //call 
        const data = await authService.userList({
            page: Number(page) || 1,
            limit: Number(limit) || 5,
        });

        //return
        return res.status(200).json(data);
    } catch (error) {
        //error
        return next(error);
    }
};

export const userDetail = async (
    req: Request<{ id: string }>,
    res: Response,
    next: NextFunction
) => {
    try {
        //get params
        const id = Number(req.params.id);

        //call
        const data = await authService.userDetail(id);

        //return
        return res.status(200).json(data);
    } catch (error) {

        //error
        return next(error);
    }
};

export const deleteUser = async (
    req: Request<{ id: string }>,
    res: Response,
    next: NextFunction
) => {
    try {
        //get params
        const id = Number(req.params.id);

        //call
        await authService.deleteUser(id);

        //return
        return res.status(200).json({ message: `Đã xóa thành công user có id: ${id}` });
    } catch (error) {
        //error
        return next(error);
    }
};

export const updateUser = async (
    req: Request<{ id: string }, {}, { email: string, password: string, role: Role }>,
    res: Response,
    next: NextFunction
) => {
    try {
        //get params
        const id = Number(req.params.id);
        //get body
        const { email, password, role } = req.body;

        //call
        await authService.updateUser(id, { email, password, role });

        //return
        return res.status(200).json({ message: `Đã cập nhật thành công user có id: ${id}` });
    } catch (error) {
        //error
        return next(error);
    }
};

export const login = async (
    req: Request<{}, {}, { email: string; password: string }>,
    res: Response,
    next: NextFunction
) => {
    try {
        //get body
        const { email, password } = req.body;

        //call
        const user = await authService.Login(email, password);

        //return
        return res.status(200).json({
            message: "Đăng nhập thành công",
            user,
        });
    } catch (error) {
        //error
        return next(error);
    }
};

export const register = async (
    req: Request<{}, {}, { email: string; password: string }>,
    res: Response,
    next: NextFunction
) => {
    try {
        //get body
        const { email, password } = req.body;

        //call
        const data = await authService.register({ email, password });

        //return
        return res.status(201).json({
            message: `Đăng ký thành công với email:${email}`,

        });
    } catch (error) {
        //error
        return next(error);
    }
};