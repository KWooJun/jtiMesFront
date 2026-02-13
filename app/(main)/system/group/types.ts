import z from "zod";

export const groupSchema = z.object({
    id: z.number().optional(),
    groupName: z.string().optional(),
    isUsed: z.preprocess(
        (val) => val === "true" || val === true || val === 1,
        z.boolean()
    ).optional(),
});

export type GroupType = z.infer<typeof groupSchema>;
