import z from "zod";

export const ReceivingSchema = z.object({
    id: z.number().positive().optional(),
    projectId: z.string().nullable().optional(),
    productId: z.number().refine((val) => val > 0, { message: "제품명" }),
    productName: z.string().nullable().optional(),
    ratedCapacity: z.number().nullable().optional(),
    customerId: z.number().optional(),
    customerName: z.string().nullable().optional(),
    departmentName: z.string().nullable().optional(),
    userName: z.string().nullable().optional(),
    storeDate: z.string({ message: "입고일" })
        .regex(/^\d{4}-\d{2}-\d{2}$/, { message: "입고일" }),
    expectedDeliveryDate: z.string({ message: "납품예정일" })
        .regex(/^\d{4}-\d{2}-\d{2}$/, { message: "납품예정일" }),
    storeDivision: z.string({ message: "입고분류" })
        .min(1, "입고분류"),
    lastRepairDate: z.string().nullable().optional(),
    stockingReason: z.string().nullable().optional(),
    remark: z.string().nullable().optional(),
    managerId: z.number().positive().optional(),
    testDate: z.string().nullable().optional(),
});

export type ReceivingType = z.infer<typeof ReceivingSchema>;