"use client";

import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { FormTable, FormRowController, FormInput } from "@/components/ui/form";
import { InoutUpdateSchema, InoutUpdateType } from "../types";
import { useValidation } from "@/hooks/useValidation";
import { fetcher } from "@/libs/fetcher";
import { useAlert } from "@/hooks/useAlert";
import { useInoutPage } from "../context";

export default function Form2() {
  const { validate } = useValidation();
  const { showSuccess, showError } = useAlert();
  const { selectedRow, refreshData, closeModal } = useInoutPage();

  const { control, handleSubmit, reset } = useForm<InoutUpdateType>({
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

  const onSubmit = async (data: InoutUpdateType) => {
    try {
      if (!selectedRow?.id) {
        showError("수정할 내역을 선택하세요.");
        return;
      }

      const payload = {
        id: selectedRow.id,
        reason: data.reason,
      };

      if (!validate(InoutUpdateSchema, payload)) return;

      await fetcher.put("/api/inventory/inout", payload);

      showSuccess("사유가 성공적으로 수정되었습니다.");
      refreshData();
      closeModal?.();
    } catch (error) {
      showError(
          error instanceof Error ? error.message : "사유 수정에 실패했습니다.",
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