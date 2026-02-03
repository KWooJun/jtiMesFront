"use client";

import { FormTable } from "@/components/ui/form";
import { useAlert } from "@/hooks/useAlert";
import { fetcher } from "@/libs/fetcher";
import { useInoutPage } from "../context";

export default function Form3() {
    const { showSuccess, showError, showConfirm } = useAlert();
    const { selectedRow, refreshData, setSelectedRow, closeModal } = useInoutPage();

    const handleDelete = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!selectedRow?.id) {
            showError("삭제할 내역을 선택하세요.");
            return;
        }

        const confirmed = await showConfirm(
            `정말로 비고를 삭제하시겠습니까?`
        );

        if (!confirmed.isConfirmed) return;

        try {
            await fetcher.put(`/api/inventory/inout/${selectedRow.id}`, {});
            showSuccess("비고가 삭제되었습니다.");
            setSelectedRow(null);
            refreshData();
            closeModal?.();
        } catch (error) {
            showError(
                error instanceof Error
                    ? error.message
                    : "비고 삭제에 실패했습니다."
            );
        }
    };

    return (
        <FormTable onSubmit={handleDelete}>
            <div className="space-y-4">
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <h3 className="text-lg font-semibold text-red-700 mb-2">
                        ⚠️ 삭제 확인
                    </h3>
                    <p className="text-gray-700">
                        다음 내역의 비고를 삭제하시겠습니까?
                    </p>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                    <div className="flex">
                        <span className="font-semibold w-32">자재명:</span>
                        <span>{selectedRow?.materalName || "-"}</span>
                    </div>
                    <div className="flex">
                        <span className="font-semibold w-32">구분:</span>
                        <span className={selectedRow?.division === 1 ? "text-blue-600" : "text-red-600"}>
                            {selectedRow?.division === 1 ? "입고" : "출고"}
                        </span>
                    </div>
                    <div className="flex">
                        <span className="font-semibold w-32">수량:</span>
                        <span>{selectedRow?.quantity || 0} {selectedRow?.unit || ""}</span>
                    </div>
                    <div className="flex">
                        <span className="font-semibold w-32">사유:</span>
                        <span>{selectedRow?.reason || "-"}</span>
                    </div>
                    <div className="flex">
                        <span className="font-semibold w-32">담당자:</span>
                        <span>{selectedRow?.manager || "-"}</span>
                    </div>
                    <div className="flex">
                        <span className="font-semibold w-32">일시:</span>
                        <span>{selectedRow?.receiptDate || "-"}</span>
                    </div>
                    <div className="flex">
                        <span className="font-semibold w-32">비고:</span>
                        <span className="text-red-600 font-semibold">{selectedRow?.remark || "-"}</span>
                    </div>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                    <p className="text-sm text-yellow-800">
                        ※ 비고만 삭제되며, 입고/불출 기록은 유지됩니다.
                    </p>
                </div>
            </div>
        </FormTable>
    );
}