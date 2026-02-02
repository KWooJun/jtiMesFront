// _forms/form3.tsx
"use client";

import { FormTable } from "@/components/ui/form";
import { useAlert } from "@/hooks/useAlert";
import { fetcher } from "@/libs/fetcher";
import { useAdjustmentPage } from "../context";

export default function Form3() {
    const { showSuccess, showError, showConfirm } = useAlert();
    const { selectedRow, refreshData, setSelectedRow, closeModal } = useAdjustmentPage();

    const handleDelete = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!selectedRow?.id) {
            showError("삭제할 조정 내역을 선택하세요.");
            return;
        }

        const confirmed = await showConfirm(
            `정말로 조정 사유를 삭제하시겠습니까?`
        );

        if (!confirmed.isConfirmed) return;

        try {
            // PUT 요청으로 reason만 null 처리
            const payload = {
                existingQuantity: selectedRow.existingQuantity,
                quantity: selectedRow.quantity,
                manager: selectedRow.manager,
                reason: null,
            };

            await fetcher.put(`/api/inventory/adjustments/${selectedRow.id}`, payload);
            showSuccess("조정 사유가 삭제되었습니다.");
            setSelectedRow(null);
            refreshData();
            closeModal?.();
        } catch (error) {
            showError(
                error instanceof Error
                    ? error.message
                    : "조정 사유 삭제에 실패했습니다."
            );
        }
    };

    return (
        <form onSubmit={handleDelete}>
            <FormTable noForm={true}>
                <div className="space-y-4">
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                        <h3 className="text-lg font-semibold text-red-700 mb-2">
                            ⚠️ 삭제 확인
                        </h3>
                        <p className="text-gray-700">
                            조정 사유만 삭제됩니다. (기록은 유지됨)
                        </p>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                        <div className="flex">
                            <span className="font-semibold w-32">담당자:</span>
                            <span>{selectedRow?.manager || "-"}</span>
                        </div>
                        <div className="flex">
                            <span className="font-semibold w-32">기존 수량:</span>
                            <span>{selectedRow?.existingQuantity || "-"}</span>
                        </div>
                        <div className="flex">
                            <span className="font-semibold w-32">조정 수량:</span>
                            <span>{selectedRow?.quantity || "-"}</span>
                        </div>
                        <div className="flex">
                            <span className="font-semibold w-32">조정 사유:</span>
                            <span className="text-red-600 font-semibold">{selectedRow?.reason || "-"}</span>
                        </div>
                        <div className="flex">
                            <span className="font-semibold w-32">조정 일시:</span>
                            <span>{selectedRow?.receiptDate || "-"}</span>
                        </div>
                    </div>

                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                        <p className="text-sm text-yellow-800">
                            ※ 조정 사유만 삭제되며, 조정 기록은 유지됩니다.
                        </p>
                    </div>
                </div>
            </FormTable>
        </form>
    );
}