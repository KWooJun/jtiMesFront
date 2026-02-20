import z from "zod";

export const productSchema = z.object({
  id: z.preprocess(
      (val) => (val === 0 || val === "" || val == null ? undefined : Number(val)),
      z.number().positive().optional()
  ),
  productName: z.string().min(1, "제품명"),
  customerName: z.string().min(1, "업체명"),
  departmentName: z.string().nullable().optional(),
  manufacturingCompany: z.string().nullable().optional(),
  manufacturingDate: z
      .number()
      .min(1000, "제조년도는 4자리 숫자여야 합니다")
      .max(9999, "제조년도는 4자리 숫자여야 합니다")
      .nullable()
      .optional(),
  serialNumber: z.string().nullable().optional(),
  ratedCapacity: z
      .number()
      .min(0, "정격용량은 3자리 숫자여야 합니다")
      .max(999, "정격용량은 3자리 숫자여야 합니다")
      .nullable()
      .optional(),
  ratedVoltage: z
      .number()
      .min(0, "정격전압은 4자리 숫자여야 합니다")
      .max(9999, "정격전압은 4자리 숫자여야 합니다")
      .nullable()
      .optional(),
  ratedBattle: z
      .number()
      .min(0, "정격전류는 2자리 숫자여야 합니다")
      .max(99, "정격전류는 2자리 숫자여야 합니다")
      .nullable()
      .optional(),
  insulationGrade: z
      .string()
      .length(1, "절연등급은 1글자여야 합니다")
      .nullable()
      .optional(),
});

export type ProductType = z.infer<typeof productSchema>;