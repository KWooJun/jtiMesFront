"use client";

import { useRouter } from "next/navigation";
import { useForm, useFieldArray } from "react-hook-form";
import MyModal from "@/components/ui/myModal";
import Form from "../../_forms/form1";
import Form3 from "../../_forms/form3";
import MyButton from "@/components/ui/myButton";
import { fetcher } from "@/libs/fetcher";
import { mutate } from "swr";
import { useRepairHistoryPage } from "../../repairHistoryPageContext";
import { useAlert } from "@/hooks/useAlert";
import { useValidation } from "@/hooks/useValidation";
import { repairHistorySchema, RepairHistoryType } from "../../types";

export default function NewRepairHistoryModal() {
  const router = useRouter();
  const { selectedStoreId } = useRepairHistoryPage();
  const { showSuccess, showError } = useAlert();
  const { validate } = useValidation();

  const { control, handleSubmit } = useForm<RepairHistoryType>({
    defaultValues: {
      repairHistoryId: 0,
      repairContent: "",
      createdAt: "",
      files: [
        {
          fileId: undefined,
          fileName: "",
        }
      ],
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

  const handleRemoveFile = async (index: number) => {
    const fileId = fields[index].fileId;

    // 기존 파일이면 서버에서 삭제
    if (fileId) {
      try {
        await fetcher.delete(`/api/delivery/repair-history-file/${fileId}`);
        showSuccess("파일이 삭제되었습니다.");
      } catch (error) {
        console.error("파일 삭제 오류:", error);
        showError("파일 삭제에 실패했습니다.");
        return;
      }
    }

    // 배열에서 제거
    remove(index);
  };

  const onSubmit = async (data: RepairHistoryType) => {
    try {
      console.log("selectedStoreId:", selectedStoreId);
      console.log("form data:", data);

      if (!selectedStoreId || selectedStoreId <= 0) {
        showError("제품을 먼저 선택해주세요.");
        return;
      }

      // 업로드된 파일들의 ID와 이름 추출
      const validFiles = data.files?.filter(file => file.fileId) || [];

      const submitData = {
        repairHistoryId: selectedStoreId,
        repairContent: data.repairContent,
        createdAt: data.createdAt,
        fileIds: validFiles.map(file => file.fileId),
      };

      console.log("submitData:", submitData);

      if (!validate(repairHistorySchema, submitData)) {
        return;
      }

      const result = await fetcher.post("/api/delivery/repair-history", submitData);
      console.log("제품수리이력 등록 성공:", result);

      await mutate(`/api/delivery/repair-history/${selectedStoreId}`);

      showSuccess("수리이력이 성공적으로 등록되었습니다");
      router.back();
    } catch (error) {
      console.error("수리이력 등록 오류:", error);
      showError(
          error instanceof Error ? error.message : "수리이력 등록에 실패했습니다."
      );
    }
  };

  return (
      <MyModal isOpen={true} onClose={handleClose} title="수리이력 등록">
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
                      onClick={() => handleRemoveFile(index)}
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