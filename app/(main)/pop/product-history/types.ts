import z from "zod";

export const productHistorySchema = z.object({
    id: z.number().optional(),
    productName: z.string().optional(),
    customerName: z.string().optional(),
    createdAt: z.string().optional(),
    repairContent: z.string().optional(),
});

export type ProductHistoryType = z.infer<typeof productHistorySchema>;
