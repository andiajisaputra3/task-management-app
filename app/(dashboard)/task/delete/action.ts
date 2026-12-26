"use server"

import { getCurrentUser } from "@/lib/get-current-user"
import prisma from "@/lib/prisma"
import { deleteTaskSchema } from "@/schemas/task-delete.schema"
import { revalidatePath } from "next/cache"

export type DeleteTaskFormState = {
    error?: string
    success?: boolean
}

export async function deleteTask(
    _prevState: DeleteTaskFormState,
    formData: FormData
): Promise<DeleteTaskFormState> {
    const user = await getCurrentUser();

    const validation = deleteTaskSchema.safeParse({
        id: formData.get("id")
    })

    if (!validation.success) {
        return {
            error: validation.error.issues[0].message
        }
    }

    const { id } = validation.data

    try {
        const result = await prisma.task.deleteMany({
            where: {
                id,
                userId: user.id
            },
        })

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
        console.error("Delete task gagal", error)

        return {
            error: "Terjadi kesalahan saat menghapus task."
        }
    }
}