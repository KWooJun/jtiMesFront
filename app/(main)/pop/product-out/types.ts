import z from "zod";

export const productInOutSchema = z.object({
    id: z.number().optional(),
    productId: z.preprocess(
        (val) => (val === "" || val === null || val === undefined || Number.isNaN(Number(val)) ? 0 : Number(val)),
        z.number().refine((val) => val > 0, { message: "제품명" })
    ),
    customerName: z.string().optional(),
    productName: z.string().optional(),
    storeDate: z.string().optional(),
    deliveryDate: z.string().optional(),
    userName: z.string().optional(),
    status: z.string({ required_error: "진행현황" })
        .min(1, "진행현황"),
    storeDivision: z.string().optional(),
});

export type ProductInOutType = z.infer<typeof productInOutSchema>;