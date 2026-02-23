"use client";

import { useForm } from "react-hook-form";
import { FormTable, FormRowController, FormInput } from "@/components/ui/form";
import MyButton from "@/components/ui/myButton";
import useSWR, { mutate } from "swr";
import { fetcher } from "@/libs/fetcher";
import { useAlert } from "@/hooks/useAlert";
import { ProfileType } from "../types";
import Spinner from "@/components/ui/spinners";
import { useEffect } from "react";

export default function InfoSection() {
  const { showSuccess, showError } = useAlert();

  const { data: profile, isLoading } = useSWR<ProfileType>(
    "/api/system/profile",
    fetcher.get,
  );

  const { control, handleSubmit, reset } = useForm<ProfileType>({
    defaultValues: {
      email: "",
      fullEmail: "",
      userName: "",
      group: "",
      phone: "",
      address: "",
    },
  });

  useEffect(() => {
    if (profile) {
      reset({
        email: profile.email?.split("@")[0] || "",
        fullEmail: profile.email || "",
        userName: profile.userName || "",
        group: profile.group || "",
        phone: profile.phone || "",
        address: profile.address || "",
      });
    }
  }, [profile, reset]);

  const onSubmit = async (data: ProfileType) => {
    try {
      if (!profile?.id) {
        showError("사용자 정보를 찾을 수 없습니다.");
        return;
      }

      const userId = profile.id as number; // ✅ 먼저 변수로 추출

      await fetcher.patch(`/api/system/profile/${userId}`, {
        phone: data.phone,
        address: data.address,
      });

      await mutate("/api/system/profile");
      showSuccess("개인정보가 수정되었습니다");
    } catch (error) {
      console.error("개인정보 수정 오류:", error);
      showError(
        error instanceof Error
          ? error.message
          : "개인정보 수정에 실패했습니다.",
      );
    }
  };

  if (isLoading) return <Spinner />;

  return (
    <div className="bg-white p-6 rounded-lg border">
      <h3 className="text-lg font-semibold mb-4 bg-blue-100 p-3 rounded">
        사용자 기본 정보
      </h3>

      <form onSubmit={handleSubmit(onSubmit)}>
        <FormTable noForm>
          <FormRowController
            control={control}
            fields={[
              {
                name: "email",
                label: "사용자 ID",
                children: <FormInput disabled className="bg-gray-100" />,
              },
              {
                name: "group",
                label: "그룹",
                children: <FormInput disabled className="bg-gray-100" />,
              },
            ]}
          />
          <FormRowController
            control={control}
            fields={[
              {
                name: "userName",
                label: "사용자명",
                children: <FormInput disabled className="bg-gray-100" />,
              },
              {
                name: "fullEmail",
                label: "이메일",
                children: <FormInput disabled className="bg-gray-100" />,
              },
            ]}
          />
          <FormRowController
            control={control}
            fields={[
              {
                name: "phone",
                label: "연락처",
                children: <FormInput />,
              },
              {
                name: "address",
                label: "주소",
                children: <FormInput />,
              },
            ]}
          />
        </FormTable>

        <div className="flex justify-end mt-4">
          <MyButton type="submit">저장</MyButton>
        </div>
      </form>
    </div>
  );
}
