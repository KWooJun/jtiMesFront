import z from "zod";

export const userRoleSchema = z.object({
    id: z.number().optional(),
    groupId: z.preprocess(
        (val) => (val === "" || val === null || val === undefined) ? undefined : Number(val),
        z.number().optional(),
    ),
    group: z.string().optional(),
    socialSecurityNumber: z.string().optional(),
    hireDate: z.string().optional(),
    userName: z.string().optional(),
    email: z.string().optional(),
    phone: z.string().optional(),
    address: z.string().optional(),
    isUsed: z.preprocess(
        (val) => val === "true" || val === true || val === 1,
        z.boolean(),
    ).optional(),
});

export type UserRoleType = z.infer<typeof userRoleSchema>;