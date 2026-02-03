"use client";

import { useForm } from "react-hook-form";
import { FormTable, FormRowController, FormInput } from "@/components/ui/form";
import { RemarkSchema, RemarkType } from "../types";
import { useValidation } from "@/hooks/useValidation";
import { fetcher } from "@/libs/fetcher";
import { useAlert } from "@/hooks/useAlert";
import { useInoutPage } from "../context";

export default function Form1() {
    const { validate } = useValidation();
    const { showSuccess, showError } = useAlert();
    const { selectedRow, refreshData, closeModal } = useInoutPage();

    const { control, handleSubmit, reset } = useForm<RemarkType>({
        defaultValues: {
            id: selectedRow?.id || 0,
            remark: "",
        },
    });

    const onSubmit = async (data: RemarkType) => {
        try {
            if (!selectedRow?.id) {
                showError("내역을 먼저 선택해주세요.");
                return;
            }

            const payload = {
                id: selectedRow.id,
                remark: data.remark,
            };

            if (!validate(RemarkSchema, payload)) return;

            await fetcher.put("/api/inventory/inout/remark", payload);

            showSuccess("비고가 성공적으로 등록되었습니다.");
            reset();
            refreshData();
            closeModal?.();
        } catch (error) {
            console.error("등록 오류:", error);
            showError(
                error instanceof Error
                    ? error.message
                    : "비고 등록에 실패했습니다."
            );
        }
    };

    return (
        <FormTable onSubmit={handleSubmit(onSubmit)}>
            {/* 선택된 내역 정보 표시 */}
            <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                        <span className="font-semibold text-gray-700">자재명:</span>
                        <span className="ml-2 text-blue-700">{selectedRow?.materialName || "없음"}</span>
                    </div>
                    <div>
                        <span className="font-semibold text-gray-700">구분:</span>
                        <span className={`ml-2 ${selectedRow?.division === 1 ? "text-blue-600" : "text-red-600"}`}>
                            {selectedRow?.division === 1 ? "입고" : "출고"}
                        </span>
                    </div>
                    <div>
                        <span className="font-semibold text-gray-700">수량:</span>
                        <span className="ml-2">{selectedRow?.quantity || 0} {selectedRow?.unit || ""}</span>
                    </div>
                    <div>
                        <span className="font-semibold text-gray-700">담당자:</span>
                        <span className="ml-2">{selectedRow?.manager || "-"}</span>
                    </div>
                </div>
            </div>

            <FormRowController
                control={control}
                fields={[
                    {
                        name: "remark",
                        label: "비고",
                        children: <FormInput placeholder="비고를 입력하세요" />
                    },
                ]}
            />
        </FormTable>
    );
}