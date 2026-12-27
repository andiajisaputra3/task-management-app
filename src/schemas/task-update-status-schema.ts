import z from "zod";

export const taskStatusSchema = z.object({
    id: z.string().min(1, "ID task tidak valid"),
    status: z.enum(
        ["TODO", "IN_PROGRESS", "DONE"],
        {error: "Status task tidak valid"}
    )
})