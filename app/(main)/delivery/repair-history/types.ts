import z from "zod";

const fileSchema = z.object({
    fileId: z.number().nullable().optional(),
    fileName: z.string().optional(),
    file: z.any().optional(),
});

export const repairHistorySchema = z.object({
    id: z.number().positive().optional(),
    repairHistoryId: z.number().optional(),
    productName: z.string().optional(),
    customerName: z.string().optional(),
    createdAts: z.string().optional(),
    projectId: z.string().optional(),
    storeDate: z.string().optional(),
    deliveryDate: z.string().optional(),
    createdAt: z.string({ required_error: "수리일" })
        .min(1, "수리일"),
    repairContent: z.string({ required_error: "수리내역" })
        .min(1, "수리내역"),
    files: z.array(fileSchema).optional(),
    historyId: z.number().optional(),
});

export type RepairHistoryType = z.infer<typeof repairHistorySchema>;