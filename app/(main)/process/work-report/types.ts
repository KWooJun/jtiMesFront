import z from "zod";

export const workReportSchema = z.object({
    id: z.number().positive().optional(),
    productId: z.coerce.number({ required_error: "제품을 선택해주세요.", invalid_type_error: "제품을 선택해주세요." })
        .positive("제품"),
    projectId: z.string().optional(),
    productName: z.string().optional(),
    customerName: z.string().optional(),
    workType: z.string({ required_error: "작업유형을 선택해주세요." })
        .min(1, "작업유형"),
    state: z.string({ required_error: "진행현황을 선택해주세요." })
        .min(1, "진행현황"),
    workContent: z.string().optional(),
    workDate: z.string({ required_error: "작업일자를 입력해주세요." })
        .min(1, "작업일자"),
    startTime: z.string({ required_error: "시작시간을 입력해주세요." })
        .min(1, "시작시간"),
    endTime: z.string({ required_error: "종료시간을 입력해주세요." })
        .min(1, "종료시간"),
    managerName: z.coerce.number().optional(),
});

export type WorkReportType = z.infer<typeof workReportSchema>;