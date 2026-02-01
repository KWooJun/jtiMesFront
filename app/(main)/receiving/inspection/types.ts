import z from "zod";

export const StoreSchema = z.object({
  id: z.number().positive().optional(),
  projectId: z.string(), //프로젝트 ID
  productName: z.string(), //제품명
  customerName: z.string(), //거래처명
  storeDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  testDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});

export const SpecSchema = z.object({
  id: z.number().positive().optional(),
  tester: z.string(),
  temperature: z.number(),
  humidity: z.number(),
  manufacturingDate: z.number(),
  manufacturingCompany: z.string(),
  serialNumber: z.string(),
  ratedCapacity: z.number(),
  ratedBattle: z.number(),
  ratedVoltage: z.number(),
  insulationGrade: z.string(),
});

export const VisualSchema = z.object({
  id: z.number().positive().optional(),
  order: z.number(),
  testResult: z.string(),
});

export const ElectricSchema = z.object({
  id: z.number().optional(),
  storeId: z.number(),
  testMethod: z.string(),
  allowableLimit: z.string(),
  testResult: z.string(),
  result: z.number(),
  order: z.number(),
});
export const WindingSchema = z.object({
  id: z.number().optional(),
  testMethod: z.string(),
  allowableLimit: z.string(),
  testResult: z.string(),
  resultList: z.array(
    z.object({
      id: z.number().optional(),
      windingResistance: z.string(),
      unit: z.string(),
      result: z.number(),
      order: z.number(),
    }),
  ),
});
export const SensorSchema = z.object({
  id: z.number().optional(),
  testMethod: z.string(),
  order: z.number(),
  allowableLimit: z.string(),
  testResult: z.string(),
  resultList: z.array(
    z.object({
      id: z.number().optional(),
      result: z.number(),
      order: z.number(),
    }),
  ),
});

export type StoreType = z.infer<typeof StoreSchema>;
export type SpecType = z.infer<typeof SpecSchema>;
export type VisualType = z.infer<typeof VisualSchema>;
export type ElectricType = z.infer<typeof ElectricSchema>;
export type WindingType = z.infer<typeof WindingSchema>;
export type SensorType = z.infer<typeof SensorSchema>;
