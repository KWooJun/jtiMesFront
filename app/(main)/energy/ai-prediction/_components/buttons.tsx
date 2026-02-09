"use client";

import Link from "next/link";
import MyButton from "@/components/ui/myButton";
import { useAiPredictionPage } from "../aiPredictionPageContext";
import { fetcher } from "@/libs/fetcher";
import { useAlert } from "@/hooks/useAlert";
import { mutate } from "swr";

export default function ActionButtons() {
  const { showError, showConfirm, showSuccess } = useAlert();
  const { selectedRow, setSelectedRow } = useAiPredictionPage();

  const handleDelete = async () => {
    try {
      const confirm = await showConfirm(`비고를 삭제하시겠습니까?`);
      if (!confirm.isConfirmed) return;

      await fetcher.delete(`/api/energy/${selectedRow?.id}`);
      await mutate("/api/energy");
      setSelectedRow(null);
      showSuccess("비고가 성공적으로 삭제되었습니다.");
    } catch (error) {
      console.error("비고 삭제 오류:", error);
      showError("비고 삭제 실패");
    }
  };

  return (
    <span className="flex justify-end gap-2">
      <Link href={"/energy/ai-prediction/new"}>
        <MyButton disabled={!selectedRow?.id || selectedRow?.remark}>
          등록
        </MyButton>
      </Link>
      <Link href={`/energy/ai-prediction/edit/${selectedRow?.id || ""}`}>
        <MyButton
          variant="success"
          disabled={!selectedRow?.id || !selectedRow?.remark}
        >
          수정
        </MyButton>
      </Link>
      <MyButton
        variant="danger"
        disabled={!selectedRow?.id || !selectedRow?.remark}
        onClick={() => handleDelete()}
      >
        삭제
      </MyButton>
    </span>
  );
}
