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
            remark: "",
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
                quantity: Number(data.quantity),
                reason: data.reason,
                remark: data.remark || "",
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
            {/* 선택된 자재 정보 표시 */}
            <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex gap-4">
                    <div>
                        <span className="font-semibold text-gray-700">선택된 자재:</span>
                        <span className="ml-2 text-blue-700">{selectedMaterial?.materialName || "없음"}</span>
                    </div>
                    <div>
                        <span className="font-semibold text-gray-700">현재 재고:</span>
                        <span className="ml-2 text-blue-700">{selectedMaterial?.realQuantity || 0} {selectedMaterial?.unit || ""}</span>
                    </div>
                </div>
            </div>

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
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "remark",
                        label: "비고",
                        children: <FormInput placeholder="비고 (선택사항)" />
                    },
                ]}
            />
        </FormTable>
    );
}