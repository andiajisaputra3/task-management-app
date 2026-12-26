import "server-only"

import { auth } from "@/auth"
import { redirect } from "next/navigation"

export async function getCurrentUser() {
    "use cache: private"

    const session = await auth()

    if (!session?.user?.id) {
        redirect("/login")
    }

    return {
        id: session.user.id,
        name: session.user.name ?? "User",
        email: session.user.email ?? "",
        avatar: session.user.image ?? "",
    }
}