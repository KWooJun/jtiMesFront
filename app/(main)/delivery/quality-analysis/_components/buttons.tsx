"use client";

import Link from "next/link";
import MyButton from "@/components/ui/myButton";
import { useQualityAnalysisPage } from "../qualityAnalysisPageContext";
import { fetcher } from "@/libs/fetcher";
import { useAlert } from "@/hooks/useAlert";
import { mutate } from "swr";

export default function ActionButtons() {
    const { showError, showConfirm, showSuccess } = useAlert();
    const { selectedRow, setSelectedRow } = useQualityAnalysisPage();

    const handleDelete = async () => {
        try {
            const confirm = await showConfirm(`삭제하시겠습니까?`);
            if (!confirm.isConfirmed) return;
            await fetcher.delete(`/api/delivery/qualityAnalysis/${selectedRow?.id}`);
            await mutate("/api/delivery/qualityAnalysis");
            setSelectedRow(null);
            showSuccess("품질분석이 성공적으로 삭제되었습니다.");
        } catch (error) {
            console.error("품질분석 삭제 오류:", error);
            showError("품질분석 삭제 실패");
        }
    };

    return (
        <span className="flex justify-end gap-2">
      <Link href="/delivery/quality-analysis/new">
        <MyButton>등록</MyButton>
      </Link>
      <Link href={`/delivery/quality-analysis/edit/${selectedRow?.id || ""}`}>
        <MyButton variant="success" disabled={!selectedRow?.id}>
          수정
        </MyButton>
      </Link>
      <MyButton
          variant="danger"
          disabled={!selectedRow?.id}
          onClick={() => handleDelete()}
      >
        삭제
      </MyButton>
    </span>
    );
}
