import z from "zod";

export const productSchema = z.object({
  id: z.preprocess(
    (val) => (val === 0 || val === "" || val == null ? undefined : Number(val)),
    z.number().positive().optional(),
  ),
  productName: z.string().min(1, "제품명"),
  customerName: z.string().min(1, "업체명"),
  departmentName: z.string().min(1, "부서명"),
  manufacturingCompany: z.string().min(1, "제조사"),
  manufacturingDate: z.preprocess(
    (val) => (val === 0 || val == null ? undefined : Number(val)),
    z.number({ message: "제조연도" }).min(1990, "제조연도"),
  ),
  serialNumber: z.string().min(1, "일련번호"),
  ratedVoltage: z.preprocess(
    (val) => (val === "" || val == null ? undefined : Number(val)),
    z.number({ message: "정격전압" }),
  ),
  ratedBattle: z.preprocess(
    (val) => (val === "" || val == null ? undefined : Number(val)),
    z.number({ message: "정격전류" }),
  ),
  ratedCapacity: z.preprocess(
    (val) => (val === "" || val == null ? undefined : Number(val)),
    z.number({ message: "정격용량" }),
  ),
  insulationGrade: z.string().min(1, "절연등급"),
});

export type ProductType = z.infer<typeof productSchema>;
