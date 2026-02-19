import z from "zod";

export const ReceivingSchema = z.object({
    id: z.preprocess(
        (val) => (val === 0 || val === "" || val == null ? undefined : Number(val)),
        z.number().positive().optional()
    ),
    projectId: z.string().nullable().optional(),
    productId: z.preprocess(
        (val) => (val === "" || val === null || val === undefined || Number.isNaN(Number(val)) ? 0 : Number(val)),
        z.number().refine((val) => val > 0, { message: "제품명" })
    ),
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
    storeDivision: z.string({ required_error: "입고분류" })
        .min(1, "입고분류"),
    lastRepairDate: z.string().nullable().optional(),
    stockingReason: z.string().nullable().optional(),
    remark: z.string().nullable().optional(),
    managerId: z.preprocess(
        (val) => (val === 0 || val === "" || val == null ? undefined : Number(val)),
        z.number().positive().optional()
    ),
    testDate: z.string().nullable().optional(),
});

export type ReceivingType = z.infer<typeof ReceivingSchema>;