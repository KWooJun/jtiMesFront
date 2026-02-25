import z from "zod";

const fileSchema = z.object({
    fileId: z.number().nullable().optional(),
    fileName: z.string().optional(),
    file: z.any().optional(),
});

export const sopSchema = z.object({
    id: z.number().positive().optional(),
    workName: z.string().optional(),
    workContent: z.string().optional(),
    version: z.string().optional(),
    revisionDate: z.string({ required_error: "개정일자" })
        .min(1, "개정일"),
    status: z.string({ required_error: "상태" })
        .min(1, "상태"),
    remark: z.string().optional(),
    files: z.array(fileSchema).optional(),
});

export type SopType = z.infer<typeof sopSchema>;