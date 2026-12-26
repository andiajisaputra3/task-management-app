
"use server"

import { getCurrentUser } from "@/lib/get-current-user"
import prisma from "@/lib/prisma"
import { createTaskSchema } from "@/schemas/task-create-schema"
import { revalidatePath } from "next/cache"

export type TaskFormState = {
    error?: string
    success?: boolean
}

export async function createTask(
    _prevState: TaskFormState,
    formData: FormData
): Promise<TaskFormState> {

    const user = await getCurrentUser()

    const validation = createTaskSchema.safeParse({
        title: formData.get("title"),
        description: formData.get("description"),
        priority: formData.get("priority"),
        dueDate: formData.get("dueDate"),
    })

    if (!validation.success) {
        return {
            error: validation.error.issues[0].message
        }
    }

    const { title, description, priority, dueDate } = validation.data

    try {
        await prisma.task.create({
            data: {
                title,
                description,
                priority,
                dueDate,
                userId: user.id,
            }
        })

        revalidatePath("/dashboard")
        revalidatePath("/task")

        return {
            success: true
        }

    } catch (error) {
        console.error("CREATE TASK ERROR:", error)

        return {
            error: "Terjadi kesalahan saat membuat task."
        }
    }
}
