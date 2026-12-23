
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { CredentialsSignin } from "next-auth";
import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";

class AccountLockedError extends CredentialsSignin {
    code = "account_locked";
}

export const { handlers, signIn, signOut, auth } = NextAuth({
    providers: [
        Credentials({
            credentials: {
                email: {
                    label: "Email",
                    type: "email",
                },
                password: {
                    label: "Password",
                    type: "password",
                },
            },

            async authorize(credentials) {
                const email = String(credentials?.email ?? "").trim().toLowerCase();
                const password = String(credentials?.password ?? "");

                // Email kosong tidak bisa dicatat berdasarkan email.
                if (!email || !password) {
                    return null;
                }

                return await prisma.$transaction(async (tx) => {
                    // Pastikan record LoginAttempt tersedia.
                    await tx.loginAttempt.upsert({
                        where: { email },
                        create: { email },
                        update: {},
                    });

                    // Kunci record agar percobaan bersamaan tidak melewati batas.
                    await tx.$queryRaw`
                        SELECT "id"
                        FROM "LoginAttempt"
                        WHERE "email" = ${email}
                        FOR UPDATE
                    `;

                    const attempt = await tx.loginAttempt.findUniqueOrThrow({
                        where: { email },
                    });

                    const now = new Date();

                    // Tolak jika masih dalam masa penguncian.
                    if (attempt.lockedUntil && attempt.lockedUntil > now) {
                        throw new AccountLockedError();
                    }

                    // Reset hitungan jika masa penguncian sudah berakhir.
                    const currentAttempts =
                        attempt.lockedUntil && attempt.lockedUntil <= now
                            ? 0
                            : attempt.attempts;

                    // Cari user berdasarkan email.
                    const user = await tx.user.findUnique({
                        where: { email },
                    });

                    let isPasswordValid = false;

                    // User harus memiliki password untuk bisa login.
                    if (user?.password) {
                        isPasswordValid = await bcrypt.compare(
                            password,
                            user.password
                        );
                    }

                    console.log("LOGIN CHECK:", {
                        email,
                        userFound: !!user,
                        hasPassword: !!user?.password,
                        isPasswordValid,
                    });

                    // Email tidak terdaftar, password kosong, atau password salah.
                    if (!user || !user.password || !isPasswordValid) {
                        const failedAttempts = currentAttempts + 1;

                        await tx.loginAttempt.update({
                            where: { email },
                            data: {
                                attempts: failedAttempts,
                                lockedUntil:
                                    failedAttempts >= 5
                                        ? new Date(Date.now() + 15 * 60 * 1000)
                                        : null,
                            },
                        });

                        console.log("LOGIN ATTEMPT UPDATED:", failedAttempts);

                        return null;
                    }

                    // Login berhasil: reset percobaan.
                    await tx.loginAttempt.update({
                        where: { email },
                        data: {
                            attempts: 0,
                            lockedUntil: null,
                        },
                    });

                    return {
                        id: user.id,
                        name: user.name,
                        email: user.email,
                    };
                });
            },


        }),
    ],

    pages: {
        signIn: "/login",
    },

    session: {
        strategy: "jwt",
    },

    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.id = user.id;
            }

            return token;
        },

        async session({ session, token }) {
            if (session.user) {
                session.user.id = token.id as string;
            }

            return session;
        },
    },

    debug: true,
});
