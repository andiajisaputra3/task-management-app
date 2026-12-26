
import { z } from "zod"

export const createTaskSchema = z.object({
    title: z
        .string()
        .trim()
        .min(1, "Judul task wajib diisi.")
        .max(100, "Judul task maksimal 100 karakter."),

    description: z
        .string()
        .transform((value) => value.trim() || null),

    priority: z.enum(["LOW", "MEDIUM", "HIGH"], {
        error: "Prioritas task tidak valid."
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
        }, "Tanggal tidak valid.")
        .transform((value) =>
            value
                ? new Date(`${value}T00:00:00.000Z`)
                : null
        )
})
