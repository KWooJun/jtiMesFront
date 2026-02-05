"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import MyModal from "@/components/ui/myModal";
import Form from "../../_forms/form1";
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
      repairContent: "",
      createdAt: "",
    },
  });

  const handleClose = () => {
    router.back();
  };

  const onSubmit = async (data: RepairHistoryType) => {
    try {
      if (!validate(repairHistorySchema, data)) {
        return;
      }

      const submitData = {
        repairContent: data.repairContent,
        createdAt: data.createdAt,
      };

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
          <span className="flex justify-end mt-4">
            <MyButton type="submit">저장</MyButton>
          </span>
        </form>
      </MyModal>
  );
}