"use client";

import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { FormTable, FormRowController, FormInput } from "@/components/ui/form";
import { useValidation } from "@/hooks/useValidation";
import { fetcher } from "@/libs/fetcher";
import { useAlert } from "@/hooks/useAlert";
import { useTransactionPage } from "../context";
import z from "zod";

const MaterialTransactionUpdateSchema = z.object({
  id: z.number().positive(),
  reason: z.string().min(1, { message: "사유" }),
});

type MaterialTransactionUpdateType = z.infer<
  typeof MaterialTransactionUpdateSchema
>;

export default function Form2() {
  const { validate } = useValidation();
  const { showSuccess, showError } = useAlert();
  const { selectedRow, setSelectedRow, refreshData, closeModal } =
    useTransactionPage();

  const { control, handleSubmit, reset } =
    useForm<MaterialTransactionUpdateType>({
      defaultValues: {
        id: selectedRow?.id || 0,
        reason: selectedRow?.reason || "",
      },
    });

  useEffect(() => {
    reset({
      id: selectedRow?.id || 0,
      reason: selectedRow?.reason || "",
    });
  }, [selectedRow, reset]);

  const onSubmit = async (data: MaterialTransactionUpdateType) => {
    try {
      if (!selectedRow?.id) {
        showError("수정할 수불 내역을 선택하세요.");
        return;
      }

      const payload = {
        id: selectedRow.id,
        reason: data.reason,
      };

      if (!validate(MaterialTransactionUpdateSchema, payload)) return;

      await fetcher.put("/api/inventory/inventoryManage", payload);

      showSuccess("수불 내역 사유가 성공적으로 수정되었습니다.");
      setSelectedRow({ ...selectedRow, reason: data.reason });
      refreshData();
      closeModal?.();
    } catch (error) {
      showError(
        error instanceof Error
          ? error.message
          : "수불 내역 수정에 실패했습니다.",
      );
    }
  };

  return (
    <FormTable onSubmit={handleSubmit(onSubmit)}>
      <FormRowController
        control={control}
        fields={[
          {
            name: "reason",
            label: "사유",
            children: <FormInput placeholder="사유를 입력하세요" />,
          },
        ]}
      />
    </FormTable>
  );
}
