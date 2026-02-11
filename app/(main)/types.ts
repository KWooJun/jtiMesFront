import z from "zod";

export const DashboardSchema = z.object({
    id: z.number().positive().optional(),
    productName: z.string().optional(),
    projectId: z.string().optional(),
    storeDate: z.string().optional(),
    expectedDeliveryDate: z.string().optional(),
});
