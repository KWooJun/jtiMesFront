import z from "zod";

export const groupRoleSchema = z.object({
    id: z.number().optional(),
    groupName: z.string().optional(),
    masterMode: z.boolean().optional(),
    createRole: z.boolean().optional(),
    readRole: z.boolean().optional(),
    updateRole: z.boolean().optional(),
    deleteRole: z.boolean().optional(),
});

export type GroupRoleType = z.infer<typeof groupRoleSchema>;
