import z from "zod";

const fileSchema = z.object({
    fileId: z.number().optional(), // 업로드된 파일의 ID
    fileName: z.string().optional(), // 파일명 (UI 표시용)
});

export const sopSchema = z.object({
    id: z.number().positive().optional(),
    workName: z.string().optional(),
    workContent: z.string().optional(),
    version: z.string().optional(),
    status: z.string().optional(),
    revisionDate: z.string().optional(),
    remark: z.string().optional(),
    fileIdList: z.array(fileSchema).optional(),
    fileNameList: z.array(fileSchema).optional(),
});

export type SopType = z.infer<typeof sopSchema>;
