import z from "zod";

export const securitySchema = z.object({
  id: z.number().optional(),
  userEmail: z.string().optional(),
  userName: z.string().optional(),
  failPossibleCycle: z.number().optional(),
  pwChangeCycle: z.number().optional(),
  isUsed: z
    .preprocess(
      (val) => val === "true" || val === true || val === 1,
      z.boolean(),
    )
    .optional(),
});

export type SecurityType = z.infer<typeof securitySchema>;
