"use client";

import Link from "next/link";
import MyButton from "@/components/ui/myButton";
import { useSecurityPage } from "../securityPageContext";
import { fetcher } from "@/libs/fetcher";
import { useAlert } from "@/hooks/useAlert";
import { mutate } from "swr";

export default function ActionButtons() {
  const { showError, showConfirm, showSuccess } = useAlert();
  const { selectedRow, setSelectedRow } = useSecurityPage();

  const handleDelete = async () => {
    try {
      const confirm = await showConfirm(
        "사용여부를 미사용으로 변경하시겠습니까?",
      );
      if (!confirm.isConfirmed) return;

      // isUsed를 false로 변경
      await fetcher.patch(`/api/system/security/${selectedRow?.id}`, {
        failPossibleCycle: selectedRow.failPossibleCycle,
        pwChangeCycle: selectedRow.pwChangeCycle,
        isUsed: false,
      });

      await mutate("/api/system/security");
      setSelectedRow(null);
      showSuccess("사용여부가 미사용으로 변경되었습니다.");
    } catch (error) {
      console.error("삭제 오류:", error);
      showError("삭제 실패");
    }
  };

  return (
    <span className="flex justify-end gap-2">
      <Link href={`/system/security/edit/${selectedRow?.id || ""}`}>
        <MyButton variant="success" disabled={!selectedRow?.id}>
          수정
        </MyButton>
      </Link>
      <MyButton
        variant="danger"
        disabled={!selectedRow?.id}
        onClick={handleDelete}
      >
        삭제
      </MyButton>
    </span>
  );
}
