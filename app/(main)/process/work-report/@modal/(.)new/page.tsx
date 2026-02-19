"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import MyModal from "@/components/ui/myModal";
import Form from "../../_forms/form1";
import MyButton from "@/components/ui/myButton";
import { fetcher } from "@/libs/fetcher";
import { mutate } from "swr";
import { useWorkReportPage } from "../../workReportPageContext";
import { useAlert } from "@/hooks/useAlert";
import { workReportSchema, WorkReportType } from "../../types";

export default function NewWorkReportModal() {
  const router = useRouter();
  const { setSelectedRow } = useWorkReportPage();
  const { showSuccess, showError } = useAlert();

  const { control, handleSubmit, setValue } = useForm<WorkReportType>({
    resolver: zodResolver(workReportSchema),
    defaultValues: {
      projectId: "",
      productId: 0,
      workType: "",
      workContent: "",
      state: "",
      workDate: "",
      startTime: "",
      endTime: "",
    },
  });

  const handleClose = () => {
    router.back();
  };

  const onSubmit = async (data: WorkReportType) => {
    try {
      const result = await fetcher.post("/api/process/work-report", data);
      console.log("작업일보 등록 성공:", result);
      setSelectedRow(result);

      await mutate("/api/process/work-report");
      showSuccess("작업일보가 성공적으로 등록되었습니다");
      router.back();
    } catch (error) {
      console.error("작업일보 등록 오류:", error);
      showError(
          error instanceof Error ? error.message : "작업일보 등록에 실패했습니다."
      );
    }
  };

  const onError = (formErrors: any) => {
    const messages = Object.values(formErrors)
        .map((err: any) => err.message)
        .filter(Boolean)
        .join(", ");
    if (messages) {
      showError(`${messages}(을)를 확인해주세요`);
    }
  };

  return (
      <MyModal isOpen={true} onClose={handleClose} title="작업일보 등록">
        <form onSubmit={handleSubmit(onSubmit, onError)}>
          <Form control={control} setValue={setValue} />
          <span className="flex justify-end mt-4">
          <MyButton type="submit">저장</MyButton>
        </span>
        </form>
      </MyModal>
  );
}