"use client";

import MyButton from "@/components/ui/myButton";
import Link from "next/link";
import { useAdjustmentPage } from "../context";
import { useAlert } from "@/hooks/useAlert";
import { fetcher } from "@/libs/fetcher";

export default function Buttons() {
    const { showSuccess, showError, showConfirm } = useAlert();
    const { selectedMaterial, selectedRow, setSelectedRow, refreshData } = useAdjustmentPage();

    const handleDelete = async () => {
        try {
            if (!selectedRow?.id) {
                showError("삭제할 조정 내역을 선택하세요.");
                return;
            }

            const confirm = await showConfirm("조정 사유를 삭제하시겠습니까?");
            if (!confirm.isConfirmed) return;

            // PUT 요청으로 reason만 null 처리
            const payload = {
                existingQuantity: selectedRow.existingQuantity,
                quantity: selectedRow.quantity,
                manager: selectedRow.manager,
                reason: null,
            };

            await fetcher.put(`/api/material-adjustments/${selectedRow.id}`, payload);
            showSuccess("조정 사유가 삭제되었습니다.");
            setSelectedRow(null);
            refreshData();
        } catch (error) {
            console.error("조정 사유 삭제 오류:", error);
            showError("조정 사유 삭제 실패");
        }
    };

    return (
        <span className="flex justify-end gap-2">
      <Link href="/inventory/adjustment/new">
        <MyButton disabled={!selectedMaterial}>등록</MyButton>
      </Link>
      <Link href={`/inventory/adjustment/edit/${selectedRow?.id}`}>
        <MyButton
            disabled={!selectedRow || !selectedMaterial}
            variant="success"
        >
          수정
        </MyButton>
      </Link>
      <MyButton
          variant="danger"
          disabled={!selectedRow || !selectedMaterial}
          onClick={handleDelete}
      >
        삭제
      </MyButton>
    </span>
    );
}