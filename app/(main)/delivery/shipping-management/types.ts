import z from "zod";

export const productOutSchema = z.object({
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
});

export type ProductOutType = z.infer<typeof productOutSchema>;
