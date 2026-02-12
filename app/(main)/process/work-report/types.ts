import z from "zod";

export const workReportSchema = z.object({
    id: z.number().positive().optional(),
    productId: z.number().optional(),
    projectId: z.string().optional(),
    productName: z.string().optional(),
    customerName: z.string().optional(),
    workType: z.string().optional(),
    workContent: z.string().optional(),
    state: z.string().optional(),
    workDate: z.string().optional(),
    startTime: z.string().optional(),
    endTime: z.string().optional(),
    managerName: z.number().optional(),
});

export type WorkReportType = z.infer<typeof workReportSchema>;
