"use client";

import { useForm } from "react-hook-form";
import { FormTable, FormRowController, FormInput } from "@/components/ui/form";
import { MaterialAdjustmentCreateSchema, MaterialAdjustmentCreateType } from "../types";
import { useValidation } from "@/hooks/useValidation";
import { fetcher } from "@/libs/fetcher";
import { useAlert } from "@/hooks/useAlert";
import { useAdjustmentPage } from "../context";

export default function Form1() {
    const { validate } = useValidation();
    const { showSuccess, showError } = useAlert();
    const { selectedMaterial, refreshData, closeModal } = useAdjustmentPage();

    const { control, handleSubmit, reset } = useForm<MaterialAdjustmentCreateType>({
        defaultValues: {
            materialId: 0,
            quantity: 0,
            reason: "",
            // remark 제거
        },
    });

    const onSubmit = async (data: MaterialAdjustmentCreateType) => {
        try {
            if (!selectedMaterial?.id) {
                showError("자재를 먼저 선택해주세요.");
                return;
            }

            const payload = {
                materialId: selectedMaterial.id,
                quantity: data.quantity,
                reason: data.reason,
                // remark 제거
            };

            if (!validate(MaterialAdjustmentCreateSchema, payload)) return;

            await fetcher.post("/api/inventory/adjustments", payload);

            showSuccess("자재 조정이 성공적으로 등록되었습니다.");
            reset();
            refreshData();
            closeModal?.();
        } catch (error) {
            console.error("등록 오류:", error);
            showError(
                error instanceof Error
                    ? error.message
                    : "자재 조정 등록에 실패했습니다."
            );
        }
    };

    return (
        <FormTable onSubmit={handleSubmit(onSubmit)}>
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "quantity",
                        label: "조정 수량",
                        children: <FormInput type="number" placeholder="조정할 수량을 입력하세요" />
                    },
                    {
                        name: "reason",
                        label: "사유",
                        children: <FormInput placeholder="사유를 입력하세요" />
                    },
                ]}
            />
        </FormTable>
    );
}