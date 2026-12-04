import { z } from "zod";

//validate
export const CreateUserSchema = z.object({
    email: z.string().email().trim(),
    password: z.string().min(6).trim(),
}).strict();

export const UpdateUserSchema = CreateUserSchema
    .partial()
    .strict()
    .refine((data) => Object.keys(data).length > 0,
        {
            message: "at least one field must be provided"
        }
    )