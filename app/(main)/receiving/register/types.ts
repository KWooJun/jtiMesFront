import z from "zod";

export const ReceivingSchema = z.object({
  id: z.number().positive().optional(),
  projectId: z
      .string({ message: "프로젝트 ID를 입력해주세요" })
      .nullable()
      .optional(), //프로젝트 ID
  productId: z.number({ message: "제품을 선택해주세요" }), //제품 ID
  productName: z.string().nullable().optional(), //제품명
  ratedCapacity: z.number().nullable().optional(), //정격용량
  customerId: z.number({ message: "거래처를 선택해주세요" }).optional(), //거래처 ID
  customerName: z.string().nullable().optional(), //거래처명
  departmentName: z.string().nullable().optional(), //부서명
  userName: z.string().nullable().optional(), //담당자명
  storeDate: z
      .string({ message: "입고일을 입력해주세요" }) //입고일 (YYYY-MM-DD)
      .regex(/^\d{4}-\d{2}-\d{2}$/, {
        message: "날짜 형식이 올바르지 않습니다 (YYYY-MM-DD)",
      }),
  storeDivision: z.string().nullable().optional(), // 입고분류
  expectedDeliveryDate: z
      .string({ message: "납품예정일을 입력해주세요" })
      .regex(/^\d{4}-\d{2}-\d{2}$/, {
        message: "날짜 형식이 올바르지 않습니다 (YYYY-MM-DD)",
      }), //납품예정일 (YYYY-MM-DD)
  lastRepairDate: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, {
        message: "날짜 형식이 올바르지 않습니다 (YYYY-MM-DD)",
      })
      .nullable()
      .optional(), //최근수리일자 (YYYY-MM-DD)
  stockingReason: z.string().nullable().optional(), //입고 사유
  remark: z.string().nullable().optional(), //비고
  managerId: z.number().positive().optional(), //담당자 ID (백엔드에서 자동 설정)
  testDate: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, {
        message: "날짜 형식이 올바르지 않습니다 (YYYY-MM-DD)",
      })
      .nullable()
      .optional(),
});

export type ReceivingType = z.infer<typeof ReceivingSchema>;