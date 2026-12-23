
"use server";

import { signIn } from "@/auth";
import { AuthError, CredentialsSignin } from "next-auth";

export type loginState = {
    error?: string;
};

export async function loginUser(
    _prevState: loginState,
    formData: FormData
): Promise<loginState> {
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");

    if (!email || !password) {
        return {
            error: "Email dan Password wajib diisi.",
        };
    }

    try {
        await signIn("credentials", {
            email,
            password,
            redirectTo: "/dashboard",
        });

        return {};
    } catch (error) {
        // Periksa apakah akun terkunci.
        if (
            error instanceof CredentialsSignin &&
            error.code === "account_locked"
        ) {
            return {
                error: "Terlalu banyak percobaan login. Silakan coba lagi dalam 15 menit.",
            };
        }

        // Periksa kegagalan autentikasi lainnya.
        if (error instanceof AuthError) {
            return {
                error: "Email atau Password salah.",
            };
        }

        throw error;
    }
}
