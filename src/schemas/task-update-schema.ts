import z from "zod"

export const updateTaskSchema = z.object({
    id: z.string().min(1, "Task ID tidak valid"),

    title: z.string().trim().min(1, "Task title wajib diisi").max(100, "Task title maksimal 100 karakter"),

    description: z.string().transform((value) => value.trim() || null),

    priority: z.enum(["LOW", "MEDIUM", "HIGH"], {
        error: "Priority tidak valid",
    }),

    dueDate: z
        .string()
        .refine((value) => {
            if (value === "") return true

            if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
                return false
            }

            const date = new Date(`${value}T00:00:00.000Z`)

            return (
                !Number.isNaN(date.getTime()) &&
                date.toISOString().slice(0, 10) === value
            )
        }, "Due date tidak valid")
        .transform((value) =>
            value ? new Date(`${value}T00:00:00.000Z`) : null
        ),
})