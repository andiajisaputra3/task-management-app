
import { z } from "zod"

export const deleteTaskSchema = z.object({
    id: z.string().min(1, "Task ID tidak valid.")
})
