"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import MyModal from "@/components/ui/myModal";
import Form from "../../_forms/form1";
import MyButton from "@/components/ui/myButton";
import { fetcher } from "@/libs/fetcher";
import { mutate } from "swr";
import { useQualityAnalysisPage } from "../../qualityAnalysisPageContext";
import { useAlert } from "@/hooks/useAlert";
import { qualityAnalysisSchema, QualityAnalysisType } from "../../types";

export default function NewQualityAnalysisModal() {
  const router = useRouter();
  const { setSelectedRow } = useQualityAnalysisPage();
  const { showSuccess, showError, showWarning } = useAlert();

  const { control, handleSubmit, setValue } = useForm<QualityAnalysisType>({
    resolver: zodResolver(qualityAnalysisSchema),
    defaultValues: {
      productId: 0,
      projectId: "",
      productName: "",
      marking: "",
      packaging: "",
      result: "",
      detailContent: "",
    },
  });

  const handleClose = () => {
    router.back();
  };

  const onSubmit = async (data: QualityAnalysisType) => {
    try {
      const result = await fetcher.post("/api/delivery/qualityAnalysis", data);
      console.log("품질분석 등록 성공:", result);
      setSelectedRow(result);

      showSuccess("품질분석이 성공적으로 등록되었습니다");
      await mutate("/api/delivery/qualityAnalysis");
      router.back();
    } catch (error) {
      console.error("품질분석 등록 오류:", error);
      showError(
          error instanceof Error ? error.message : "품질분석 등록에 실패했습니다."
      );
    }
  };

  const onError = (formErrors: any) => {
    const messages = Object.values(formErrors)
        .map((err: any) => err.message)
        .filter(Boolean)
        .join(", ");
    if (messages) {
      showWarning(`${messages}(을)를 확인해주세요`);
    }
  };

  return (
      <MyModal isOpen={true} onClose={handleClose} title="품질분석 등록">
        <form onSubmit={handleSubmit(onSubmit, onError)}>
          <Form control={control} setValue={setValue} />
          <span className="flex justify-end mt-4">
          <MyButton type="submit">저장</MyButton>
        </span>
        </form>
      </MyModal>
  );
}