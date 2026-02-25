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

// 자재 조정 등록 스키마
export const MaterialAdjustmentCreateSchema = z.object({
  materialId: z.number().positive({ message: "자재" }),
  quantity: z.coerce.number({ message: "수량" }),
  reason: z.string().min(1, { message: "조정 사유" }),
  // remark 제거
});

export type MaterialAdjustmentCreateType = z.infer<
  typeof MaterialAdjustmentCreateSchema
>;

// 자재 조정 수정 스키마 (reason만 수정)
export const MaterialAdjustmentUpdateSchema = z.object({
  id: z.number().positive(),
  reason: z.string().min(1, { message: "조정 사유" }),
});

export type MaterialAdjustmentUpdateType = z.infer<
  typeof MaterialAdjustmentUpdateSchema
>;
