"use client";

import { useForm, Controller } from "react-hook-form";  // ← Controller 추가
import { FormTable, FormRowController, FormInput } from "@/components/ui/form";
import MySelect from "@/components/ui/input/mySelect";
import { MaterialTransactionCreateSchema, MaterialTransactionCreateType } from "../types";
import { useValidation } from "@/hooks/useValidation";
import { fetcher } from "@/libs/fetcher";
import { useAlert } from "@/hooks/useAlert";
import { useTransactionPage } from "../context";

export default function Form1() {
    const { validate } = useValidation();
    const { showSuccess, showError } = useAlert();
    const { selectedMaterial, refreshData, closeModal } = useTransactionPage();

    const { control, handleSubmit, reset } = useForm<MaterialTransactionCreateType>({
        defaultValues: {
            materialId: 0,
            quantity: 0,
            reason: "",
            division: 1,
        },
    });

    const onSubmit = async (data: MaterialTransactionCreateType) => {
        try {
            if (!selectedMaterial?.id) {
                showError("자재를 먼저 선택해주세요.");
                return;
            }

            const payload = {
                materialId: selectedMaterial.id,
                quantity: Number(data.quantity),
                reason: data.reason,
                division: Number(data.division),
            };

            console.log("전송 데이터:", payload);

            if (!validate(MaterialTransactionCreateSchema, payload)) return;

            await fetcher.post("/api/inventory/inventoryManage", payload);

            showSuccess("수불 내역이 성공적으로 등록되었습니다.");
            reset();
            refreshData();
            closeModal?.();
        } catch (error) {
            console.error("등록 오류:", error);
            showError(
                error instanceof Error
                    ? error.message
                    : "수불 내역 등록에 실패했습니다."
            );
        }
    };

    return (
        <FormTable onSubmit={handleSubmit(onSubmit)}>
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
                        name: "division",
                        label: "구분",
                        children: (
                            <Controller
                                name="division"
                                control={control}
                                render={({ field }) => (
                                    <MySelect
                                        value={field.value}
                                        onChange={field.onChange}
                                        options={[
                                            { label: "입고", value: 1 },
                                            { label: "출고", value: 2 },
                                        ]}
                                    />
                                )}
                            />
                        )
                    },
                    {
                        name: "quantity",
                        label: "수량",
                        children: <FormInput type="number" placeholder="수량을 입력하세요" />
                    },
                ]}
            />
            <FormRowController
                control={control}
                fields={[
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