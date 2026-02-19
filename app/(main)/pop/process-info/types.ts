import z from "zod";

export const processInfoSchema = z.object({
    id: z.number().optional(),
    productId: z.coerce.number().optional(),
    projectId: z.string().optional(),
    productName: z.string().optional(),
    customerName: z.string().optional(),
    storeDate: z.string().optional(),
    expectedDeliveryDate: z.string().optional(),
    userName: z.string().optional(),
    status: z.string().optional(),
    dday: z.string().optional(),
    remark: z.string().optional(),
});

export type ProcessInfoType = z.infer<typeof processInfoSchema>;

// 작업 목록 타입
export const processDetailSchema = z.object({
    id: z.number().optional(),
    productId: z.coerce.number().optional(),
    process: z.string({ required_error: "공정" })
        .min(1, "공정"),
    status: z.string({ required_error: "진행현황" })
        .min(1, "진행현황"),
    managerName: z.string().optional(),
    workDate: z.string({ required_error: "작업일자" })
        .min(1, "작업일자"),
    remark: z.string().optional(),
});

export type ProcessDetailType = z.infer<typeof processDetailSchema>;