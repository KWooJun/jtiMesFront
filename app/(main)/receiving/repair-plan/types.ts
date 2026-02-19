import z from "zod";

// 외주 스키마
export const OutsourcingSchema = z.object({
  id: z.number().positive().optional(),
  companyName: z.string().min(1, { message: "업체명을 입력해주세요" }),
  expectedDeliveryDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, {
    message: "날짜 형식이 올바르지 않습니다 (YYYY-MM-DD)",
  }),
  reason: z.string().min(1, { message: "외주 사유를 입력해주세요" }),
  storeDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, {
    message: "날짜 형식이 올바르지 않습니다 (YYYY-MM-DD)",
  }),
});

// 수리설계 등록용 스키마 (managerId 제거)
export const RepairPlanWithOutsourcingSchema = z.object({
  id: z.number().positive().optional(),
  productName: z.string().min(1, { message: "제품명을 선택해주세요" }),
  problem: z.string().min(1, { message: "문제점을 입력해주세요" }),
  designContent: z.string().min(1, { message: "설계 내용을 입력해주세요" }),
  testDueDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, {
    message: "날짜 형식이 올바르지 않습니다 (YYYY-MM-DD)",
  }),
  outsourcingList: z.array(OutsourcingSchema).optional(),
});

// 수리설계 조회용 스키마 (userName 추가)
export const RepairPlanListItemSchema = z.object({
  id: z.number(),
  productName: z.string(),
  projectId: z.string(),
  userName: z.string(), // managerId → userName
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