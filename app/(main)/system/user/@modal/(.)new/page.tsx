"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import MyModal from "@/components/ui/myModal";
import Form from "../../_forms/form1";
import MyButton from "@/components/ui/myButton";
import { fetcher } from "@/libs/fetcher";
import { mutate } from "swr";
import { useUserPage } from "../../userPageContext";
import { useAlert } from "@/hooks/useAlert";
import { useValidation } from "@/hooks/useValidation";
import { userSchema, UserType } from "../../types";

export default function NewGroupModal() {
  const router = useRouter();
  const { setSelectedRow } = useUserPage();
  const { showSuccess, showError } = useAlert();
  const { validate } = useValidation();

  const { control, handleSubmit, setValue } = useForm<UserType>({
    defaultValues: {
      email: "",
      userName: "",
      socialSecurityNumber: "",
      phone: "",
      hireDate: "",
      groupId: 0,
      isUsed: true,
    },
  });

  const handleClose = () => {
    router.back();
  };

  const onSubmit = async (data: UserType) => {
    try {
      const parsed = userSchema.parse(data);

      if (!validate(userSchema, parsed)) {
        return;
      }

      const result = await fetcher.post("/api/system/user/user", parsed);
      setSelectedRow(result);
      await mutate("/api/system/user/user");
      showSuccess("사용자가 성공적으로 등록되었습니다");
      router.back();
    } catch (error) {
      console.error("사용자 등록 오류:", error);
      showError(
          error instanceof Error ? error.message : "사용자 등록에 실패했습니다."
      );
    }
  };

  return (
      <MyModal isOpen={true} onClose={handleClose} title="사용자 등록">
        <form onSubmit={handleSubmit(onSubmit)}>
          <Form control={control} setValue={setValue} />
          <span className="flex justify-end mt-4">
                    <MyButton type="submit">저장</MyButton>
                </span>
        </form>
      </MyModal>
  );
}