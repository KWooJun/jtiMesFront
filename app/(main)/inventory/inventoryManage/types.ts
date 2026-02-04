import z from "zod";

// 자재 목록 스키마
export const InventorySchema = z.object({
  id: z.number().positive(),
  materialName: z.string(),
  materialDivision: z.string().optional(),
  standard: z.string().optional(),
  realQuantity: z.number(),
  unit: z.string().optional(),
});

export type InventoryType = z.infer<typeof InventorySchema>;

// 수불 내역 스키마 (조회용)
export const MaterialTransactionSchema = z.object({
  id: z.number().positive().optional(),
  manager: z.string().optional(),
  quantity: z.number(),
  reason: z.string().optional(),
  receiptDate: z.string().optional(),
  division: z.number(), // 1: 입고, 2: 출고
  remark: z.string().optional(),
});

export type MaterialTransactionType = z.infer<typeof MaterialTransactionSchema>;

// 수불 등록 스키마
export const MaterialTransactionCreateSchema = z.object({
  materialId: z.number().positive({ message: "자재를 선택해주세요" }),
  quantity: z.coerce.number({ message: "수량을 입력해주세요" }),
  reason: z.string().min(1, { message: "사유를 입력해주세요" }),
  division: z.coerce.number().min(1).max(2, { message: "입출고 구분을 선택해주세요" }),
});

export type MaterialTransactionCreateType = z.infer<typeof MaterialTransactionCreateSchema>;

// 수불 수정 스키마 (사유만)
export const MaterialTransactionUpdateSchema = z.object({
  id: z.number().positive(),
  reason: z.string().min(1, { message: "사유를 입력해주세요" }),
});

export type MaterialTransactionUpdateType = z.infer<typeof MaterialTransactionUpdateSchema>;