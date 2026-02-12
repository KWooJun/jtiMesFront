import z from "zod";

export const workReportSchema = z.object({
    id: z.number().positive().optional(),
    productId: z.coerce.number().optional(),    // string → number 자동 변환
    projectId: z.string().optional(),
    productName: z.string().optional(),
    customerName: z.string().optional(),
    workType: z.string().optional(),
    workContent: z.string().optional(),
    state: z.string().optional(),
    workDate: z.string().optional(),
    startTime: z.string().optional(),
    endTime: z.string().optional(),
    managerName: z.coerce.number().optional(),  // ID를 담는 거라면 coerce.number
    // managerName: z.string().optional(),       // 이름을 담는 거라면 string
});

export type WorkReportType = z.infer<typeof workReportSchema>;
