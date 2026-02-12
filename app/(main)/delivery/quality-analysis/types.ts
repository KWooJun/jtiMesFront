import z from "zod";

export const qualityAnalysisSchema = z.object({
    id: z.number().optional(),
    productId: z.coerce.number().optional(),
    projectId: z.string().optional(),
    productName: z.string().optional(),
    marking: z.string().optional(),
    packaging: z.string().optional(),
    userName: z.string().optional(),
    result: z.string().optional(),
    createdAt: z.string().optional(),
    remark: z.string().optional(),
    detailContent: z.string().optional()
});

export type QualityAnalysisType = z.infer<typeof qualityAnalysisSchema>;
