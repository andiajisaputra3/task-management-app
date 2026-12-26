"use server"

import { getCurrentUser } from "@/lib/get-current-user"
import prisma from "@/lib/prisma"
import { updateTaskSchema } from "@/schemas/task-update-schema"
import { revalidatePath } from "next/cache"

export type TaskUpdateFormState = {
    error?: string
    success?: boolean
}

export async function updateTask(
    _prevState: TaskUpdateFormState,
    formData: FormData
): Promise<TaskUpdateFormState> {
    const user = await getCurrentUser();

    const validation = updateTaskSchema.safeParse({
        id: formData.get("id"),
        title: formData.get("title"),
        description: formData.get("description"),
        priority: formData.get("priority"),
        dueDate: formData.get("dueDate"),
    });

    if (!validation.success) {
        return {
            error: validation.error.issues[0].message
        }
    }

    const { id, title, description, priority, dueDate } = validation.data

    try {

        const result = await prisma.task.updateMany({
            where: {
                id,
                userId: user.id
            },
            data: {
                title,
                description,
                priority,
                dueDate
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
        console.error("Update task error", error)

        return {
            success: false,
            error: "Terjadi kesalahan saat update task"
        }
    }
}