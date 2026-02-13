"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import MyModal from "@/components/ui/myModal";
import Form from "../../../_forms/form";
import MyButton from "@/components/ui/myButton";
import { fetcher } from "@/libs/fetcher";
import { mutate } from "swr";
import { useSecurityPage } from "../../../securityPageContext";
import { useAlert } from "@/hooks/useAlert";
import { useValidation } from "@/hooks/useValidation";
import { securitySchema, SecurityType } from "../../../types";

export default function EditSecurityModal() {
  const router = useRouter();
  const { selectedRow, setSelectedRow } = useSecurityPage();
  const { showSuccess, showError } = useAlert();
  const { validate } = useValidation();

  const { control, handleSubmit, setValue } = useForm<SecurityType>({
    defaultValues: {
      id: selectedRow?.id || 0,
      userEmail: selectedRow?.userEmail || "",
      userName: selectedRow?.userName || "",
      failPossibleCycle: selectedRow?.failPossibleCycle || 5,
      pwChangeCycle: selectedRow?.pwChangeCycle || 180,
      isUsed: selectedRow?.isUsed ?? true,
    },
  });

  const handleClose = () => {
    router.back();
  };

  const onSubmit = async (data: SecurityType) => {
    try {
      const parsed = securitySchema.parse({
        ...data,
        failPossibleCycle: Number(data.failPossibleCycle),
        pwChangeCycle: Number(data.pwChangeCycle),
      });

      if (!validate(securitySchema, parsed)) {
        return;
      }

      await fetcher.patch(`/api/system/security/${selectedRow?.id}`, {
        failPossibleCycle: parsed.failPossibleCycle,
        pwChangeCycle: parsed.pwChangeCycle,
        isUsed: parsed.isUsed,
      });

      await mutate("/api/system/security");
      showSuccess("시스템 보안 설정이 성공적으로 수정되었습니다");
      router.back();
    } catch (error) {
      console.error("시스템 보안 수정 오류:", error);
      showError(
        error instanceof Error
          ? error.message
          : "시스템 보안 수정에 실패했습니다.",
      );
    }
  };

  return (
    <MyModal isOpen={true} onClose={handleClose} title="시스템 보안 수정">
      <form onSubmit={handleSubmit(onSubmit)}>
        <Form control={control} setValue={setValue} />
        <span className="flex justify-end mt-4">
          <MyButton type="submit">저장</MyButton>
        </span>
      </form>
    </MyModal>
  );
}
