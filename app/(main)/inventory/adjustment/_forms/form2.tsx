"use client";

import { useForm } from "react-hook-form";
import { FormTable, FormRowController, FormInput } from "@/components/ui/form";
import { MaterialAdjustmentUpdateSchema, MaterialAdjustmentUpdateType } from "../types";
import { useValidation } from "@/hooks/useValidation";
import { fetcher } from "@/libs/fetcher";
import { useAlert } from "@/hooks/useAlert";
import { useAdjustmentPage } from "../context";

export default function Form2() {
    const { validate } = useValidation();
    const { showSuccess, showError } = useAlert();
    const { selectedRow, refreshData, closeModal } = useAdjustmentPage();

    const { control, handleSubmit } = useForm<MaterialAdjustmentUpdateType>({
        defaultValues: {
            id: selectedRow?.id || 0,
            reason: selectedRow?.reason || "",
        },
    });

    const onSubmit = async (data: MaterialAdjustmentUpdateType) => {
        try {
            if (!selectedRow?.id) {
                showError("수정할 조정 내역을 선택하세요.");
                return;
            }

            const payload = {
                id: selectedRow.id,
                reason: data.reason,
            };

            if (!validate(MaterialAdjustmentUpdateSchema, payload)) return;

            await fetcher.put(`/api/inventory/adjustments`, payload);

            showSuccess("자재 조정 사유가 성공적으로 수정되었습니다.");
            refreshData();
            closeModal?.();
        } catch (error) {
            showError(
                error instanceof Error
                    ? error.message
                    : "자재 조정 수정에 실패했습니다."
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
                        label: "조정 사유",
                        children: <FormInput placeholder="조정 사유를 입력하세요" />
                    },
                ]}
            />
        </FormTable>
    );
}