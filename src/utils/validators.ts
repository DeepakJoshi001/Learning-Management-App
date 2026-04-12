import { z } from "zod";

export const loginSchema = z.object({
    email: z.string().email("Please enter a valid email address."),
    password: z
        .string()
        .min(1, "Password is required")
        .min(6, "Password must be at least 6 characters long."),
});

export const registrationSchema = z.object({
    username: z.string().min(1, "username is required"),
    email: z.string().email("Please enter a valid email address."),
    password: z.string().min(6, "Password must be at least 6 characters long."),
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type RegistrationFormData = z.infer<typeof registrationSchema>;