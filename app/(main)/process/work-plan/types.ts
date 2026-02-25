import z from "zod";

const fileSchema = z.object({
    fileId: z.number().nullable().optional(),
    fileName: z.string().optional(),
    file: z.any().optional(),
});

export const workPlanSchema = z.object({
    id: z.number().positive().optional(),
    projectId: z.string().optional(),
    productId: z.coerce.number({ required_error: "제품을 선택해주세요.", invalid_type_error: "제품을 선택해주세요." })
        .positive("제품을 선택해주세요."),
    productName: z.string().optional(),
    workContent: z.string({ required_error: "작업내용을 선택해주세요." })
        .min(1, "작업내용을 선택해주세요."),
    writerName: z.string().optional(),
    fileNames: z.string().optional(),
    storeDate: z.string().optional(),
    expectedDeliveryDate: z.string().optional(),
    managerId: z.coerce.number({ required_error: "담당자를 선택해주세요." }).positive("담당자를 선택해주세요."),
    remark: z.string().optional(),
    files: z.array(fileSchema).optional(),
});

export type WorkPlanType = z.infer<typeof workPlanSchema>;