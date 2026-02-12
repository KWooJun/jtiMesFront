"use client";

import Link from "next/link";
import MyButton from "@/components/ui/myButton";
import { useRepairHistoryPage } from "../repairHistoryPageContext";
import { fetcher } from "@/libs/fetcher";
import { useAlert } from "@/hooks/useAlert";
import { mutate } from "swr";

export default function ActionButtons() {
    const { showError, showConfirm, showSuccess } = useAlert();
    const { selectedDetailRow, setSelectedDetailRow, selectedRow } = useRepairHistoryPage();

    const handleDelete = async () => {
        try {
            const confirm = await showConfirm(`삭제하시겠습니까?`);
            if (!confirm.isConfirmed) return;

            await fetcher.delete(`/api/delivery/repair-history/${selectedDetailRow?.id}`);

            // selectedRow.id 사용
            if (selectedRow?.id) {
                await mutate(`/api/delivery/repair-history/${selectedRow.id}`);
            }
            await mutate("/api/delivery/repair-history");

            setSelectedDetailRow(null);
            showSuccess("제품수리이력이 성공적으로 삭제되었습니다.");
        } catch (error) {
            console.error("제품수리이력 삭제 오류:", error);
            showError("제품수리이력 삭제 실패");
        }
    };

    return (
        <span className="flex justify-end gap-2">
            <Link href="/delivery/repair-history/new">
                <MyButton>등록</MyButton>
            </Link>
            <Link href={`/delivery/repair-history/edit/${selectedDetailRow?.id || ""}`}>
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