import z from "zod";

export const workInventorySchema = z.object({
    id: z.number().optional(),
    productId: z.coerce.number({ required_error: "제품명", invalid_type_error: "제품명" })
        .positive("제품명"),
    projectId: z.string().optional(),
    productName: z.string().optional(),
    customerName: z.string().optional(),
    storeDate: z.string().optional(),
    expectedDeliveryDate: z.string().optional(),
    userName: z.string().optional(),
    status: z.string({ required_error: "진행현황" })
        .min(1, "진행현황"),
    dday: z.string().optional(),
});

export type WorkInventoryType = z.infer<typeof workInventorySchema>;