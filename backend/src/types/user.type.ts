//logic
export interface User {
    id: number
    email: string
    password: string
    role: Role
    createdAt: Date
    updatedAt?: Date
}

export enum Role {
    USER = "user",
    ADMIN = "admin"
}

export type CreateUserDTO = Pick<User, "email" | "password" | "role">
export type UpdateUserDTO = Partial<CreateUserDTO>