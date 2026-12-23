
"use server";

import { z } from "zod";
import bcrypt from "bcryptjs";
import prisma from "@/lib/prisma";
import { redirect } from "next/navigation";

const registerSchema = z.object({
    name: z.string().min(2, "Nama minimal 2 karakter"),
    email: z.string().email("Format email tidak valid"),
    password: z.string().min(8, "Password minimal 8 karakter"),
    confirmPassword: z.string().min(8, "Konfirmasi password minimal 8 karakter"),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Password dan konfirmasi password tidak cocok",
    path: ["confirmPassword"],
});

export type RegisterState = {
    error?: string;
};

export async function registerUser(
    _prevState: RegisterState,
    formData: FormData
): Promise<RegisterState> {
    const validation = registerSchema.safeParse({
        name: formData.get("name"),
        email: formData.get("email"),
        password: formData.get("password"),
        confirmPassword: formData.get("confirmPassword"),
    });

    if (!validation.success) {
        const errors = validation.error.flatten().fieldErrors;
        
        console.log(errors?.confirmPassword);

        return {
            error: validation.error.issues[0].message,
        };
    }

    const { name, email, password } = validation.data;

    const existingUser = await prisma.user.findUnique({
        where: { email },
    });

    if (existingUser) {
        return {
            error: "Email sudah terdaftar.",
        };
    }

    const passwordHash = await bcrypt.hash(password, 12);

    await prisma.user.create({
        data: {
            name,
            email,
            password: passwordHash,
        },
    });

    redirect("/login?registered=true");
}
