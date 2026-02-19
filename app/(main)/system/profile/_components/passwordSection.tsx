"use client";

import { useForm } from "react-hook-form";
import { FormTable, FormRowController, FormInput } from "@/components/ui/form";
import MyButton from "@/components/ui/myButton";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import { useAlert } from "@/hooks/useAlert";
import { PasswordType, passwordSchema, ProfileType } from "../types"; // ✅ ProfileType 추가
import { zodResolver } from "@hookform/resolvers/zod";

export default function PasswordSection() {
  const { showSuccess, showError } = useAlert();

  const { data: profile } = useSWR<ProfileType>(
    "/api/system/profile",
    fetcher.get,
  ); // ✅ 타입 지정

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PasswordType>({
    resolver: zodResolver(passwordSchema),
    defaultValues: {
      password: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data: PasswordType) => {
    try {
      if (!profile?.id) {
        showError("사용자 정보를 찾을 수 없습니다.");
        return;
      }

      await fetcher.patch(`/api/system/profile/password/${profile.id}`, {
        password: data.password,
        newPassword: data.newPassword,
      });

      showSuccess("비밀번호가 변경되었습니다");
      reset();
    } catch (error) {
      console.error("비밀번호 변경 오류:", error);
      showError(
        error instanceof Error
          ? error.message
          : "비밀번호 변경에 실패했습니다.",
      );
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg border">
      <h3 className="text-lg font-semibold mb-4 bg-blue-100 p-3 rounded">
        비밀번호 변경
      </h3>

      <form onSubmit={handleSubmit(onSubmit)}>
        <FormTable noForm>
          <FormRowController
            control={control}
            fields={[
              {
                name: "password",
                label: "현재 비밀번호",
                children: <FormInput type="password" />,
              },
            ]}
          />
          <FormRowController
            control={control}
            fields={[
              {
                name: "newPassword",
                label: "새 비밀번호",
                children: <FormInput type="password" />,
              },
            ]}
          />
          <FormRowController
            control={control}
            fields={[
              {
                name: "confirmPassword",
                label: "비밀번호 확인",
                children: <FormInput type="password" />,
              },
            ]}
          />
        </FormTable>

        {(errors.password || errors.newPassword || errors.confirmPassword) && (
          <div className="mt-2 text-red-500 text-sm">
            {errors.password?.message ||
              errors.newPassword?.message ||
              errors.confirmPassword?.message}
          </div>
        )}

        <div className="flex justify-end mt-4">
          <MyButton type="submit">변경</MyButton>
        </div>
      </form>
    </div>
  );
}
