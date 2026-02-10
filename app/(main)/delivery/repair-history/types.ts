import z from "zod";

const fileSchema = z.object({
    fileId: z.number().optional(), // 업로드된 파일의 ID
    fileName: z.string().optional(), // 파일명 (UI 표시용)
});

export const repairHistorySchema = z.object({
    id: z.number().positive().optional(),
    repairHistoryId: z.number().positive().optional(),
    productName: z.string().optional(),
    customerName: z.string().optional(),
    createdAts: z.string().optional(),
    projectId: z.string().optional(),
    storeDate: z.string().optional(),
    deliveryDate: z.string().optional(),
    createdAt: z.string().optional(),
    repairContent: z.string().optional(),
    files: z.array(fileSchema).optional(),
});

export type RepairHistoryType = z.infer<typeof repairHistorySchema>;
