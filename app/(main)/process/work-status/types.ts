import z from "zod";

export const workStatusSchema = z.object({
    id: z.number().positive().optional(),
    projectId: z.string().optional(),
    productName: z.string().optional(),
    customerName: z.string().optional(),
    storeDate: z.string().optional(),
    productId: z.number().optional(),
    process: z.string({ required_error: "공정을 선택하세요" })
        .min(1, "공정"),
    status: z.string({ required_error: "진행현황을 선택하세요" })
        .min(1, "진행현황"),
    workDate: z.string({ required_error: "작업일자를 선택하세요" })
        .min(1, "작업일자"),
    remark: z.string().optional(),
    storeId: z.number().optional(),
});

export type WorkStatusType = z.infer<typeof workStatusSchema>;