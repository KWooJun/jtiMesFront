// app/(main)/inventoryManage/materials/_forms/form3.tsx
"use client";

import { FormTable } from "@/components/ui/form";
import { useAlert } from "@/hooks/useAlert";
import { fetcher } from "@/libs/fetcher";
import { usePage } from "../context";

export default function Form3() {
    const { showSuccess, showError, showConfirm } = useAlert();
    const { selectedRow, refreshData, setSelectedRow, closeModal } = usePage();

    const handleDelete = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!selectedRow?.id) {
            showError("삭제할 자재를 선택하세요.");
            return;
        }

        const confirmed = await showConfirm(
            `정말로 "${selectedRow.materialName}"을(를) 삭제하시겠습니까?`
        );

        if (!confirmed) return;

        try {
            await fetcher.delete(`/api/inventory/materials/${selectedRow.id}`);
            showSuccess("자재품목이 삭제되었습니다.");
            setSelectedRow(null);  // 선택 해제
            refreshData();         // 목록 갱신
            closeModal?.();        // 모달 닫기
        } catch (error) {
            showError(
                error instanceof Error
                    ? error.message
                    : "자재품목 삭제에 실패했습니다."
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
                        다음 자재를 삭제하시겠습니까?
                    </p>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                    <div className="flex">
                        <span className="font-semibold w-32">자재명:</span>
                        <span>{selectedRow?.materialName || "-"}</span>
                    </div>
                    <div className="flex">
                        <span className="font-semibold w-32">자재구분:</span>
                        <span>{selectedRow?.materialDivision || "-"}</span>
                    </div>
                    <div className="flex">
                        <span className="font-semibold w-32">규격/사양:</span>
                        <span>{selectedRow?.standard || "-"}</span>
                    </div>
                    <div className="flex">
                        <span className="font-semibold w-32">제조업체:</span>
                        <span>{selectedRow?.manufacturingCompany || "-"}</span>
                    </div>
                    <div className="flex">
                        <span className="font-semibold w-32">단위:</span>
                        <span>{selectedRow?.unit || "-"}</span>
                    </div>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                    <p className="text-sm text-yellow-800">
                        ※ 삭제된 데이터는 복구할 수 없습니다.
                    </p>
                </div>
            </div>
        </FormTable>
    );
}