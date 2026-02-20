import z from "zod";

export const MaterialSchema = z.object({
  id: z.preprocess(
      (val) => (val === 0 || val === "" || val == null ? undefined : Number(val)),
      z.number().positive().optional()
  ),
  materialName: z.string().min(1, "자재명"),
  materialDivision: z.string({ message: "" }).optional(),
  standard: z.string({ message: "" }).optional(),
  manufacturingCompany: z.string({ message: "제조/구매 업체명" }).optional(),
  unit: z.string({ message: "단위" }).optional(),
  createdAt: z
      .string({ message: "입고일" })
      .regex(/^\d{4}-\d{2}-\d{2}$/, {
        message: "입고일 날짜 형식",
      })
      .optional(),
});

export type MaterialType = z.infer<typeof MaterialSchema>;