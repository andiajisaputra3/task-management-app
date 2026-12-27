"use server"

import { getCurrentUser } from "@/lib/get-current-user"
import prisma from "@/lib/prisma";
import { taskStatusSchema } from "@/schemas/task-update-status-schema";
import { revalidatePath } from "next/cache";

export async function updateStatus(input: unknown) {
    const user = await getCurrentUser();

    const validation = taskStatusSchema.safeParse(input);

    if (!validation.success) {
        return {
            error: validation.error.issues[0].message
        }
    }

    const { id, status } = validation.data

    try {
        const result = await prisma.task.updateMany({
            where: {
                id,
                userId: user.id
            },
            data: {
                status
            }
        });

        if (result.count === 0) {
            return {
                error: "Task tidak ditemukan"
            }
        }

        revalidatePath("/dashboard")
        revalidatePath("/task")

        return {
            success: true
        }
    } catch (error) {
        console.error("Update status gagal", error)

        return {
            error: "Terjadi kesalahan saat update status task"
        }
    }
}