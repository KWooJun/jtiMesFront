import z from "zod";

export const workStatusSchema = z.object({
    id: z.number().positive().optional(),
    projectId: z.string().optional(),
    productName: z.string().optional(),
    customerName: z.string().optional(),
    storeDate: z.string().optional(),
    productId: z.number().optional(),
    status: z.string().optional(),
    process: z.string().optional(),
    workDate: z.string().optional(),
    remark: z.string().optional(),
    storeId: z.number().optional(),
});

export type WorkStatusType = z.infer<typeof workStatusSchema>;
