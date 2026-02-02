"use client";

import { useForm } from "react-hook-form";
import { FormTable, FormRowController, FormInput } from "@/components/ui/form";
import { MaterialAdjustmentSchema, MaterialAdjustmentType } from "../types";
import { useValidation } from "@/hooks/useValidation";
import { fetcher } from "@/libs/fetcher";
import { useAlert } from "@/hooks/useAlert";
import { useAdjustmentPage } from "../context";

export default function Form2() {
    const { validate } = useValidation();
    const { showSuccess, showError } = useAlert();
    const { selectedRow, refreshData, closeModal } = useAdjustmentPage();

    const { control, handleSubmit } = useForm<MaterialAdjustmentType>({
        defaultValues: {
            existingQuantity: selectedRow?.existingQuantity || "",
            quantity: selectedRow?.quantity || "",
            manager: selectedRow?.manager || "",
            reason: selectedRow?.reason || "",
        },
    });

    const onSubmit = async (data: MaterialAdjustmentType) => {
        try {
            if (!selectedRow?.id) {
                showError("수정할 조정 내역을 선택하세요.");
                return;
            }

            const payload = {
                existingQuantity: data.existingQuantity,
                quantity: data.quantity,
                manager: data.manager,
                reason: data.reason,
            };

            await fetcher.put(`/api/inventory/adjustments/${selectedRow.id}`, payload);

            showSuccess("자재 조정이 성공적으로 수정되었습니다.");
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
                        name: "existingQuantity",
                        label: "기존 수량",
                        children: <FormInput placeholder="기존 수량" />
                    },
                    {
                        name: "quantity",
                        label: "조정 수량",
                        children: <FormInput placeholder="조정할 수량" />
                    },
                ]}
            />
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "manager",
                        label: "담당자",
                        children: <FormInput placeholder="담당자명을 입력하세요" />
                    },
                    {
                        name: "reason",
                        label: "조정 사유",
                        children: <FormInput placeholder="조정 사유 (선택사항)" />
                    },
                ]}
            />
        </FormTable>
    );
}