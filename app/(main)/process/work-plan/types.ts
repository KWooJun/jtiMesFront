import z from "zod";

const fileSchema = z.object({
    fileId: z.number().optional(), // 업로드된 파일의 ID
    fileName: z.string().optional(), // 파일명 (UI 표시용)
});


export const workPlanSchema = z.object({
    id: z.number().positive().optional(),
    projectId: z.string().optional(),
    productName: z.string().optional(),
    workContent: z.string().optional(),
    writerName: z.string().optional(),
    fileNames: z.string().optional(),
    storeDate: z.string().optional(),
    expectedDeliveryDate: z.string().optional(),
    managerId: z.coerce.number().optional(),
    remark: z.string().optional(),
    files: z.array(fileSchema).optional(),
});

export type WorkPlanType = z.infer<typeof workPlanSchema>;
