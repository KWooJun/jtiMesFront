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

// 자재 조정 스키마 (등록용)
export const MaterialAdjustmentCreateSchema = z.object({
  materialId: z.number().positive({ message: "자재를 선택해주세요" }),
  quantity: z.number({ message: "수량을 입력해주세요" }),
  reason: z.string().min(1, { message: "사유를 입력해주세요" }),
  remark: z.string().optional(),
});

export type MaterialAdjustmentCreateType = z.infer<typeof MaterialAdjustmentCreateSchema>;

// 자재 조정 스키마 (조회용)
export const MaterialAdjustmentSchema = z.object({
  id: z.number().positive().optional(),
  receiptDate: z.string().optional(),
  existingQuantity: z.string().optional(),
  quantity: z.string().optional(),
  manager: z.string().optional(),
  reason: z.string().optional().nullable(),
});

export type MaterialAdjustmentType = z.infer<typeof MaterialAdjustmentSchema>;