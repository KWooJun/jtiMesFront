"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import MyModal from "@/components/ui/myModal";
import Form from "../../_forms/form1";
import MyButton from "@/components/ui/myButton";
import { fetcher } from "@/libs/fetcher";
import { mutate } from "swr";
import { useWorkStatusPage } from "../../workStatusPageContext";
import { useAlert } from "@/hooks/useAlert";
import { useValidation } from "@/hooks/useValidation";
import { workStatusSchema, WorkStatusType } from "../../types";

export default function NewWorkStatusModal() {
  const router = useRouter();
  const { selectedStoreId } = useWorkStatusPage();
  const { showSuccess, showError } = useAlert();
  const { validate } = useValidation();

  const { control, handleSubmit } = useForm<WorkStatusType>({
    defaultValues: {
      storeId: selectedStoreId || null,
      process: "",
      status: "",
      workDate: "",
      remark: "",
    },
  });

  const handleClose = () => {
    router.back();
  };

  const onSubmit = async (data: WorkStatusType) => {
    try {
      if (!selectedStoreId) {
        showError("먼저 입고 항목을 선택해주세요.");
        return;
      }

      if (!validate(workStatusSchema, data)) {
        return;
      }

      const submitData = {
        storeId: selectedStoreId,
        process: data.process,
        status: data.status,
        workDate: data.workDate,
        remark: data.remark,
      };

      console.log("등록 데이터:", submitData);

      const result = await fetcher.post("/api/process/work-status", submitData);
      console.log("작업현황 등록 성공:", result);

      await mutate(`/api/process/work-status/${selectedStoreId}`);

      showSuccess("작업현황이 성공적으로 등록되었습니다");
      router.back();
    } catch (error) {
      console.error("작업현황 등록 오류:", error);
      showError(
          error instanceof Error ? error.message : "작업현황 등록에 실패했습니다."
      );
    }
  };

  if (!selectedStoreId) {
    return (
        <MyModal isOpen={true} onClose={handleClose} title="작업현황 등록">
          <div className="p-4 text-center text-red-500">
            먼저 입고 항목을 선택해주세요.
          </div>
        </MyModal>
    );
  }

  return (
      <MyModal isOpen={true} onClose={handleClose} title="작업현황 등록">
        <form onSubmit={handleSubmit(onSubmit)}>
          <Form control={control} />
          <span className="flex justify-end mt-4">
            <MyButton type="submit">저장</MyButton>
          </span>
        </form>
      </MyModal>
  );
}