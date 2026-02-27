import z from "zod";

// 외주 스키마 - 업체명과 입고일 필수로 변경
export const OutsourcingSchema = z.object({
  id: z.preprocess(
      (val) => (val === 0 || val === "" || val == null ? undefined : Number(val)),
      z.number().positive().optional()
  ),
  companyName: z.string().min(1, { message: "업체명을 입력해주세요" }), // 필수
  expectedDeliveryDate: z.string().nullable().optional(),
  reason: z.string().nullable().optional(),
  storeDate: z.string().min(1, { message: "입고일을 선택해주세요" }), // 필수
});

// 수리설계 등록용 스키마
export const RepairPlanWithOutsourcingSchema = z.object({
  id: z.preprocess(
      (val) => (val === 0 || val === "" || val == null ? undefined : Number(val)),
      z.number().positive().optional()
  ),
  productName: z.string().min(1, { message: "제품명을 선택해주세요" }),
  problem: z.string().nullable().optional(),
  designContent: z.string().nullable().optional(),
  testDueDate: z.string().nullable().optional(),
  outsourcingList: z.array(OutsourcingSchema).optional(),
  workContent: z.string().nullable().optional(),
});

// 수리설계 조회용 스키마
export const RepairPlanListItemSchema = z.object({
  id: z.number(),
  productName: z.string(),
  projectId: z.string(),
  userName: z.string(),
  problem: z.string(),
  designContent: z.string(),
  storeId: z.number(),
  testDueDate: z.string(),
  hasOutsourcing: z.number(),
  storeDate: z.string().optional().nullable(),
  expectedDeliveryDate: z.string().optional().nullable(),
});

export type OutsourcingType = z.infer<typeof OutsourcingSchema>;
export type RepairPlanWithOutsourcingType = z.infer<typeof RepairPlanWithOutsourcingSchema>;
export type RepairPlanListItemType = z.infer<typeof RepairPlanListItemSchema>;
export type RepairPlanType = RepairPlanListItemType;