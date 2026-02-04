"use client";

import { useRouter } from "next/navigation";
import { useForm, useFieldArray } from "react-hook-form";
import MyModal from "@/components/ui/myModal";
import Form from "../../_forms/form1";
import Form3 from "../../_forms/form3";
import MyButton from "@/components/ui/myButton";
import { fetcher } from "@/libs/fetcher";
import { mutate } from "swr";
import { useWorkPlanPage } from "../../workPlanPageContext";
import { useAlert } from "@/hooks/useAlert";
import { useValidation } from "@/hooks/useValidation";
import { workPlanSchema, WorkPlanType } from "../../types";

export default function NewWorkPlanModal() {
  const router = useRouter();
  const { setSelectedRow } = useWorkPlanPage();
  const { showSuccess, showError } = useAlert();
  const { validate } = useValidation();

  const { control, handleSubmit } = useForm<WorkPlanType>({
    defaultValues: {
      projectId: "",
      productName: "",
      workContent: "",
      managerName: 0,
      remark: "",
      files: [],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "files",
  });

  const handleClose = () => {
    router.back();
  };

  const handleAddFile = () => {
    append({
      fileId: undefined,
      fileName: "",
    });
  };

  const onSubmit = async (data: WorkPlanType) => {
    try {
      if (!validate(workPlanSchema, data)) {
        return;
      }

      // 업로드된 파일들의 ID만 추출
      const fileIds = data.files
          ?.filter(file => file.fileId)
          .map(file => file.fileId) || [];

      // 작업계획 등록 데이터 준비
      const submitData = {
        ...data,
        fileIds, // 파일 ID 배열 추가
        files: undefined, // files 필드는 제거
      };

      const result = await fetcher.post("/api/process/work-plan", submitData);
      console.log("작업계획 등록 성공:", result);
      setSelectedRow(result);

      await mutate("/api/process/work-plan");
      showSuccess("작업계획이 성공적으로 등록되었습니다");
      router.back();
    } catch (error) {
      console.error("작업계획 등록 오류:", error);
      showError(
          error instanceof Error ? error.message : "작업계획 등록에 실패했습니다."
      );
    }
  };

  return (
      <MyModal isOpen={true} onClose={handleClose} title="작업계획 등록">
        <form onSubmit={handleSubmit(onSubmit)}>
          <Form control={control} />

          <div className="flex justify-between mt-4 border-t border-gray-300 pt-2">
            <span className="text-sm font-semibold">파일 정보</span>
            <MyButton type="button" variant="success" onClick={handleAddFile}>
              추가
            </MyButton>
          </div>

          {fields.map((field, index) => (
              <div key={field.id} className="relative mt-4">
                <div className="flex justify-end items-center mb-2">
                  <MyButton
                      type="button"
                      variant="danger"
                      onClick={() => remove(index)}
                  >
                    삭제
                  </MyButton>
                </div>
                <Form3 control={control} index={index} />
              </div>
          ))}

          <span className="flex justify-end mt-4">
          <MyButton type="submit">저장</MyButton>
        </span>
        </form>
      </MyModal>
  );
}