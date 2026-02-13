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
    process: z.string().optional(),
    status: z.string().optional(),
    managerName: z.string().optional(),
    workDate: z.string().optional(),
    remark: z.string().optional(),
});

export type ProcessDetailType = z.infer<typeof processDetailSchema>;