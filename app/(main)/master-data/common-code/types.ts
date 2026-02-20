import z from "zod";

export const TreeDetailSchema = z.object({
  id: z.preprocess(
      (val) => (val === 0 || val === "" || val == null ? undefined : Number(val)),
      z.number().positive().optional()
  ),
  commonGroup: z.string().min(1, "공통그룹"),
  categoryId: z.preprocess(
      (val) => (val === 0 || val === "" || val == null ? undefined : Number(val)),
      z.number().positive().optional()
  ),
  code: z.string().min(1, "코드"),
  codeName: z.string().min(1, "코드명"),
  isActive: z.number(),
  remark: z.string().nullable().optional(),
});

export const TreeMasterSchema = z.object({
  id: z.preprocess(
      (val) => (val === 0 || val === "" || val == null ? undefined : Number(val)),
      z.number().positive().optional()
  ),
  groupName: z.string().min(1, "그룹명"),
  details: z.array(TreeDetailSchema).optional(),
});

export type TreeMasterType = z.infer<typeof TreeMasterSchema>;
export type TreeDetailType = z.infer<typeof TreeDetailSchema>;