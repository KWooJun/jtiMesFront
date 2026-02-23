import z from "zod";

export const profileSchema = z.object({
  id: z.number(),
  userName: z.string().optional(),
  email: z.string().optional(),
  fullEmail: z.string().optional(),
  group: z.string().optional(),
  phone: z.string().optional(),
  address: z.string().optional(),
});

export const passwordSchema = z
  .object({
    password: z.string().min(1, "현재 비밀번호를 입력해주세요"),
    newPassword: z
      .string()
      .min(8, "새 비밀번호는 최소 8자 이상이어야 합니다")
      .regex(/^(?=.*[a-zA-Z])(?=.*[0-9])/, "영문과 숫자를 포함해야 합니다"),
    confirmPassword: z.string().min(1, "비밀번호 확인을 입력해주세요"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "새 비밀번호가 일치하지 않습니다",
    path: ["confirmPassword"],
  });

export type ProfileType = z.infer<typeof profileSchema>;
export type PasswordType = z.infer<typeof passwordSchema>;
