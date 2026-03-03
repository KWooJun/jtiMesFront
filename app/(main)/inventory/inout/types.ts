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

// 자재명 목록 스키마
export const MaterialNameSchema = z.object({
  id: z.number().positive(),
  materialName: z.string(),
});

export type MaterialNameType = z.infer<typeof MaterialNameSchema>;

// 입출고 등록 스키마
export const InoutCreateSchema = z.object({
  materialId: z.number().positive({ message: "자재를 선택해주세요" }),
  quantity: z.number().positive({ message: "수량은 0보다 커야 합니다" }),
  reason: z.string().min(1, { message: "사유를 입력해주세요" }),
  division: z.number().min(1).max(2, { message: "구분을 선택해주세요" }), // 1: 입고, 2: 출고
});

export type InoutCreateType = z.infer<typeof InoutCreateSchema>;

// 입출고 수정 스키마 (사유만 수정 가능)
export const InoutUpdateSchema = z.object({
  id: z.number().positive({ message: "ID가 필요합니다" }),
  reason: z.string().min(1, { message: "사유를 입력해주세요" }),
});

export type InoutUpdateType = z.infer<typeof InoutUpdateSchema>;