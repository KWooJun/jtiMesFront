import z from "zod";

export const productInOutSchema = z.object({
    id: z.number().optional(),
    productId: z.number().optional(),
    customerName: z.string().optional(),
    productName: z.string().optional(),
    storeDate: z.string().optional(),
    deliveryDate: z.string().optional(),
    userName: z.string().optional(),
    status: z.string().optional(),
    storeDivision: z.string().optional(),
});

export type ProductInOutType = z.infer<typeof productInOutSchema>;
