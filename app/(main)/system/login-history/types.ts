import z from "zod";

export const loginHistorySchema = z.object({
  userId: z.number().optional(),
  userName: z.string().optional(),
  year: z.number().optional(),
  jan: z.number().optional(),
  feb: z.number().optional(),
  mar: z.number().optional(),
  apr: z.number().optional(),
  may: z.number().optional(),
  jun: z.number().optional(),
  jul: z.number().optional(),
  aug: z.number().optional(),
  sep: z.number().optional(),
  oct: z.number().optional(),
  nov: z.number().optional(),
  decem: z.number().optional(),
});

export const loginHistoryDetailSchema = z.object({
  id: z.number().optional(),
  loginDate: z.string().optional(),
  loginIp: z.string().optional(),
  successLogin: z.boolean().optional(),
});

export type LoginHistoryType = z.infer<typeof loginHistorySchema>;
export type LoginHistoryDetailType = z.infer<typeof loginHistoryDetailSchema>;
