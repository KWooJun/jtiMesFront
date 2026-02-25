"use client";

import MyButton from "@/components/ui/myButton";
import Link from "next/link";
import { useInoutPage } from "../context";
import { useAlert } from "@/hooks/useAlert";
import { fetcher } from "@/libs/fetcher";

export default function Buttons() {
  const { showSuccess, showError, showConfirm } = useAlert();
  const { selectedRow, setSelectedRow, refreshData } = useInoutPage();

  // 비고가 있는지 여부
  const hasRemark = selectedRow?.remark != null && selectedRow.remark !== "";

  const handleDelete = async () => {
    try {
      if (!selectedRow?.id) {
        showError("삭제할 내역을 선택하세요.");
        return;
      }

      const confirm = await showConfirm("비고를 삭제하시겠습니까?");
      if (!confirm.isConfirmed) return;

      await fetcher.put(`/api/inventory/inout/${selectedRow.id}`, {});
      showSuccess("비고가 삭제되었습니다.");
      setSelectedRow(null);
      refreshData();
    } catch (error) {
      console.error("비고 삭제 오류:", error);
      showError("비고 삭제 실패");
    }
  };

  return (
    <span className="flex justify-end gap-2">
      {/* 비고 없을 때만 등록 활성화 */}
      <Link href={`/inventory/inout/new/${selectedRow?.id}`}>
        <MyButton disabled={!selectedRow || hasRemark}>등록</MyButton>
      </Link>
      {/* 비고 있을 때만 수정/삭제 활성화 */}
      <Link href={`/inventory/inout/edit/${selectedRow?.id}`}>
        <MyButton disabled={!selectedRow || !hasRemark} variant="success">
          수정
        </MyButton>
      </Link>
      <MyButton
        variant="danger"
        disabled={!selectedRow || !hasRemark}
        onClick={handleDelete}
      >
        삭제
      </MyButton>
    </span>
  );
}
