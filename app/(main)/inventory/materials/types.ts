import z from "zod";

export const MaterialSchema = z.object({
  id: z.number().positive().optional(),
  materialName: z.string({ message: "" }),
  materialDivision: z.string({ message: "" }),
  standard: z.string({ message: "" }),
  manufacturingCompany: z.string({ message: "제조/구매 업체명" }),
  unit: z.string({ message: "단위" }),
  createdAt: z
    .string({ message: "입고일" })
    .regex(/^\d{4}-\d{2}-\d{2}$/, {
      message: "입고일 날짜 형식",
    })
    .optional(),
});

export type MaterialType = z.infer<typeof MaterialSchema>;
