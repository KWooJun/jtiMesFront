"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import MyModal from "@/components/ui/myModal";
import RemarkForm from "../../../_forms/remarkForm";
import MyButton from "@/components/ui/myButton";
import { fetcher } from "@/libs/fetcher";
import { mutate } from "swr";
import { useAiPredictionPage } from "../../../aiPredictionPageContext";
import { useAlert } from "@/hooks/useAlert";

export default function EditRemarkModal() {
  const router = useRouter();
  const { selectedRow, setSelectedRow } = useAiPredictionPage();
  const { showSuccess, showError } = useAlert();

  const { control, handleSubmit } = useForm({
    defaultValues: {
      id: selectedRow.id || 0,
      remark: selectedRow.remark || "",
    },
  });

  const handleClose = () => {
    router.back();
  };

  const onSubmit = async (data: any) => {
    try {
      const result = await fetcher.post("/api/energy", data);
      console.log("비고 수정 성공:", result);
      setSelectedRow(result);

      await mutate("/api/energy");
      showSuccess("비고가 성공적으로 수정되었습니다");
      router.back();
    } catch (error) {
      console.error("비고 수정 오류:", error);
      showError(
        error instanceof Error ? error.message : "비고 수정에 실패했습니다.",
      );
    }
  };

  return (
    <MyModal isOpen={true} onClose={handleClose} title="비고 수정">
      <form onSubmit={handleSubmit(onSubmit)}>
        <RemarkForm control={control} />

        <span className="flex justify-end mt-4">
          <MyButton type="submit">저장</MyButton>
        </span>
      </form>
    </MyModal>
  );
}
