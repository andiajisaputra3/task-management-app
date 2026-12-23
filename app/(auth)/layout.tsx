import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { connection } from "next/server";

async function AuthGuard({
    children,
}: {
    children: React.ReactNode;
}) {
    await connection();

    const session = await auth();

    if (session?.user) {
        redirect("/dashboard");
    }

    return <>{children}</>;
}

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <Suspense fallback={<div className="flex items-center justify-center p-6">Loading...</div>}>
            <AuthGuard>{children}</AuthGuard>
        </Suspense>
    );
}