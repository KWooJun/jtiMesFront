"use client";

import { useRouter } from "next/navigation";
import { useForm, useFieldArray } from "react-hook-form";
import MyModal from "@/components/ui/myModal";
import Form from "../../_forms/form1";
import MyButton from "@/components/ui/myButton";
import { fetcher } from "@/libs/fetcher";
import { mutate } from "swr";
import { useWorkInventoryPage } from "../../workInventoryPageContext";
import { useAlert } from "@/hooks/useAlert";
import { useValidation } from "@/hooks/useValidation";
import { workInventorySchema, WorkInventoryType } from "../../types";

export default function NewWorkInventoryModal() {
  const router = useRouter();
  const { setSelectedRow } = useWorkInventoryPage();
  const { showSuccess, showError } = useAlert();
  const { validate } = useValidation();

  const { control, handleSubmit, setValue } = useForm<WorkInventoryType>({
    defaultValues: {
      productName: "",
      status: ""
    },
  });

  const handleClose = () => {
    router.back();
  };

  const onSubmit = async (data: WorkInventoryType) => {
    try {
      if (!validate(workInventorySchema, data)) {
        return;
      }

      const result = await fetcher.post("/api/delivery/work-inventory", data);
      console.log("재공재고 등록 성공:", result);
      setSelectedRow(result);

      await mutate("/api/delivery/work-inventory");
      showSuccess("재공재고가 성공적으로 등록되었습니다");
      router.back();
    } catch (error) {
      console.error("재공재고 등록 오류:", error);
      showError(
        error instanceof Error ? error.message : "재공재고 등록에 실패했습니다."
      );
    }
  };

  return (
    <MyModal isOpen={true} onClose={handleClose} title="재공재고 등록">
      <form onSubmit={handleSubmit(onSubmit)}>
        <Form control={control} setValue={setValue}/>
        <span className="flex justify-end mt-4">
          <MyButton type="submit">저장</MyButton>
        </span>
      </form>
    </MyModal>
  );
}
