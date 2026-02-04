"use client";

import Link from "next/link";
import MyButton from "@/components/ui/myButton";
import { useWorkPlanPage } from "../workPlanPageContext";
import { fetcher } from "@/libs/fetcher";
import { useAlert } from "@/hooks/useAlert";
import { mutate } from "swr";

export default function ActionButtons() {
    const { showError, showConfirm, showSuccess } = useAlert();
    const { selectedRow, setSelectedRow } = useWorkPlanPage();

    const handleDelete = async () => {
        try {
            const confirm = await showConfirm(`삭제하시겠습니까?`);
            if (!confirm.isConfirmed) return;
            await fetcher.delete(`/api/process/work-plan/${selectedRow?.id}`);
            await mutate("/api/process/work-plan");
            setSelectedRow(null);
            showSuccess("작업계획이 성공적으로 삭제되었습니다.");
        } catch (error) {
            console.error("작업계획 삭제 오류:", error);
            showError("작업계획 삭제 실패");
        }
    };

    return (
        <span className="flex justify-end gap-2">
      <Link href="/process/work-plan/new">
        <MyButton>등록</MyButton>
      </Link>
      <Link href={`/process/work-plan/edit/${selectedRow?.id || ""}`}>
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
