import z from "zod";

export const groupSchema = z.object({
    id: z.number().optional(),
    groupName: z.string().min(1, "그룹명"),
    isUsed: z.preprocess(
        (val) => val === "true" || val === true || val === 1,
        z.boolean({ required_error: "사용여부", invalid_type_error: "사용여부" }),
    ),
});

export type GroupType = z.infer<typeof groupSchema>;