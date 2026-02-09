import z from "zod";

export const electroSchema = z.object({
  id: z.number().optional(),
  createdAt: z.string().optional(),
  processName: z.string().optional(),
  facilityName: z.string().optional(),
  powerPredict: z.number().optional(),
  powerUsage: z.number().optional(),
  r2value: z.number().optional(),
  remark: z.string().optional(),
});

export type ElectroType = z.infer<typeof electroSchema>;

export interface ElectroResType extends ElectroType {
  diff: number | null;
}
