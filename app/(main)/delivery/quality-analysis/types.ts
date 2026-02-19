import z from "zod";

export const qualityAnalysisSchema = z.object({
    id: z.number().optional(),
    productId: z.coerce.number({ required_error: "제품명", invalid_type_error: "제품명" })
        .positive("제품명"),
    projectId: z.string().optional(),
    productName: z.string().optional(),
    marking: z.string({ required_error: "마킹상태" })
        .min(1, "마킹상태"),
    packaging: z.string({ required_error: "포장상태" })
        .min(1, "포장상태"),
    userName: z.string().optional(),
    result: z.string({ required_error: "분석결과" })
        .min(1, "분석결과"),
    createdAt: z.string().optional(),
    remark: z.string().optional(),
    detailContent: z.string({ required_error: "상세내용" })
        .min(1, "상세내용"),
});

export type QualityAnalysisType = z.infer<typeof qualityAnalysisSchema>;