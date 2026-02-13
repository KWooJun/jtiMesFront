"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import MyModal from "@/components/ui/myModal";
import Form from "../../_forms/form1";
import MyButton from "@/components/ui/myButton";
import { fetcher } from "@/libs/fetcher";
import { mutate } from "swr";
import { useProcessInfoPage } from "../../processInfoPageContext";
import { useAlert } from "@/hooks/useAlert";
import { useValidation } from "@/hooks/useValidation";
import { processDetailSchema, ProcessDetailType } from "../../types";

export default function NewProcessInfoModal() {
  const router = useRouter();
  const { selectedProductId, setSelectedDetailRow } = useProcessInfoPage();
  const { showSuccess, showError } = useAlert();
  const { validate } = useValidation();

  const { control, handleSubmit } = useForm<ProcessDetailType>({
    defaultValues: {
      productId: selectedProductId || undefined,
      process: "",
      status: "",
      workDate: "",
    },
  });

  const handleClose = () => {
    router.back();
  };

  const onSubmit = async (data: ProcessDetailType) => {
    try {
      if (!selectedProductId) {
        showError("먼저 제품을 선택해주세요.");
        return;
      }

      if (!validate(processDetailSchema, data)) {
        return;
      }

      const submitData = {
        productId: selectedProductId,
        process: data.process,
        status: data.status,
        workDate: data.workDate,
      };

      const result = await fetcher.post("/api/pop/process-info", submitData);
      console.log("작업 등록 성공:", result);
      setSelectedDetailRow(result);

      await mutate(`/api/pop/process-info/${selectedProductId}`);
      await mutate("/api/pop/process-info");
      showSuccess("작업이 성공적으로 등록되었습니다");
      router.back();
    } catch (error) {
      console.error("작업 등록 오류:", error);
      showError(
          error instanceof Error ? error.message : "작업 등록에 실패했습니다."
      );
    }
  };

  if (!selectedProductId) {
    return (
        <MyModal isOpen={true} onClose={handleClose} title="공정별 정보등록">
          <div className="p-4 text-center text-red-500">
            먼저 제품을 선택해주세요.
          </div>
        </MyModal>
    );
  }

  return (
      <MyModal isOpen={true} onClose={handleClose} title="공정별 정보등록" className="!w-96">
        <form onSubmit={handleSubmit(onSubmit)}>
          <Form control={control} />
          <span className="flex justify-end mt-4 gap-2">
                    <MyButton type="submit">저장</MyButton>
                    <MyButton variant="danger" type="button" onClick={handleClose}>취소</MyButton>
                </span>
        </form>
      </MyModal>
  );
}