import z from "zod";

export const userSchema = z.object({
    id: z.number().optional(),
    email: z.string().min(1, "이메일"),
    userName: z.string().min(1, "사용자명"),
    groupId: z.union([z.string(), z.number()])
        .refine(
            (val) => val !== "" && val !== null && val !== undefined && Number(val) > 0,
            { message: "그룹" }
        )
        .transform((val) => Number(val)),
    group: z.string().optional(),
    socialSecurityNumber: z.string().optional(),
    hireDate: z.string().optional(),
    phone: z.string().optional(),
    address: z.string().optional(),
    isUsed: z.preprocess(
        (val) => val === "true" || val === true || val === 1,
        z.boolean(),
    ).optional(),
});

export type UserType = z.infer<typeof userSchema>;