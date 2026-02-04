"use client";

import Link from "next/link";
import MyButton from "@/components/ui/myButton";
import { useWorkStatusPage } from "../workStatusPageContext";
import { fetcher } from "@/libs/fetcher";
import { useAlert } from "@/hooks/useAlert";
import { mutate } from "swr";

export default function ActionButtons() {
    const { showError, showConfirm, showSuccess } = useAlert();
    const { selectedDetailRow, setSelectedDetailRow, selectedStoreId } = useWorkStatusPage();

    const handleDelete = async () => {
        try {
            const confirm = await showConfirm(`삭제하시겠습니까?`);
            if (!confirm.isConfirmed) return;

            // API 경로 수정 (실제 경로에 맞게)
            await fetcher.delete(`/api/process/work-status/${selectedDetailRow?.id}`);

            // Table2 데이터 새로고침 (selectedStoreId 사용)
            if (selectedStoreId) {
                await mutate(`/api/process/work-status/${selectedStoreId}`);
            }
            // Table1 데이터도 새로고침
            await mutate("/api/process/work-status");

            setSelectedDetailRow(null);
            showSuccess("작업현황이 성공적으로 삭제되었습니다.");
        } catch (error) {
            console.error("작업현황 삭제 오류:", error);
            showError("작업현황 삭제 실패");
        }
    };

    return (
        <span className="flex justify-end gap-2">
            <Link href="/process/work-status/new">
                <MyButton>등록</MyButton>
            </Link>
            <Link href={`/process/work-status/edit/${selectedDetailRow?.id || ""}`}>
                <MyButton variant="success" disabled={!selectedDetailRow?.id}>
                    수정
                </MyButton>
            </Link>
            <MyButton
                variant="danger"
                disabled={!selectedDetailRow?.id}
                onClick={() => handleDelete()}
            >
                삭제
            </MyButton>
        </span>
    );
}