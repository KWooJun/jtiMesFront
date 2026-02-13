import z from "zod";

export const managerSchema = z.object({
  id: z.number().positive().optional(),
  supplier_id: z.number().positive().optional(),
  name: z.string().min(1, "담당자명은 필수입니다"),
  department_name: z.string().nullable().optional(),
  position: z.string().nullable().optional(),
  phone_number: z
    .string()
    .regex(/^\d{3}-\d{4}-\d{4}$/, "전화번호는 XXX-XXXX-XXXX 형식이어야 합니다")
    .or(z.literal(""))
    .nullable()
    .optional(),
  email: z
    .string()
    .regex(
      /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$|^$/,
      "올바른 이메일 형식이 아닙니다",
    )
    .nullable()
    .optional(),
  role: z.string().nullable().optional(),
});

export const supplierSchema = z.object({
  id: z.number().positive().optional(),
  supplier_name: z.string().min(1, "업체명은 필수입니다"),
  business_number: z
    .string()
    .regex(/^\d{3}-\d{2}-\d{5}$/, "사업자번호는 XXX-XX-XXXXX 형식이어야 합니다")
    .or(z.literal(""))
    .nullable()
    .optional(),
  representative_name: z.string().nullable().optional(),
  account_number: z.string().nullable().optional(),

  contact: z
    .string()
    .regex(
      /^\d{2,3}-\d{3,4}-\d{4}$/,
      "전화번호는 XX(X)-XXX(X)-XXXX 형식이어야 합니다",
    )
    .or(z.literal(""))
    .nullable()
    .optional(),
  fax: z
    .string()
    .regex(
      /^\d{2,3}-\d{3,4}-\d{4}$/,
      "팩스번호는 XX(X)-XXX(X)-XXXX 형식이어야 합니다",
    )
    .or(z.literal(""))
    .nullable()
    .optional(),
  address: z.string().nullable().optional(),
  is_active: z.union([z.literal(0), z.literal(1)]),
  managers: z.array(managerSchema).optional(),
});

export type SupplierType = z.infer<typeof supplierSchema>;
export type ManagerType = z.infer<typeof managerSchema>;
