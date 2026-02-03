import z from "zod";

// 자재 입고/불출 스키마 (조회용)
export const MaterialReceiptSchema = z.object({
  id: z.number().positive(),
  materialName: z.string(),  // typo 그대로 유지 (백엔드 스펙)
  materialDivision: z.string().optional(),
  standard: z.string().optional(),
  realQuantity: z.number(),
  unit: z.string().optional(),
  division: z.number(), // 1: 입고, 2: 출고
  reason: z.string().optional(),
  manager: z.string().optional(),
  quantity: z.number(),
  receiptDate: z.string().optional(),
  remark: z.string().optional().nullable(),
});

export type MaterialReceiptType = z.infer<typeof MaterialReceiptSchema>;

// 비고 등록/수정 스키마
export const RemarkSchema = z.object({
  id: z.number().positive({ message: "ID가 필요합니다" }),
  remark: z.string().min(1, { message: "비고를 입력해주세요" }),
});

export type RemarkType = z.infer<typeof RemarkSchema>;