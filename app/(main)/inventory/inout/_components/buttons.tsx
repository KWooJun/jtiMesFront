"use client";

import MyButton from "@/components/ui/myButton";
import Link from "next/link";
import { useInoutPage } from "../context";
import { useAlert } from "@/hooks/useAlert";
import { fetcher } from "@/libs/fetcher";

export default function Buttons() {
    const { showSuccess, showError, showConfirm } = useAlert();
    const { selectedRow, setSelectedRow, refreshData } = useInoutPage();

    const handleDelete = async () => {
        try {
            if (!selectedRow?.id) {
                showError("삭제할 내역을 선택하세요.");
                return;
            }

            const confirm = await showConfirm("비고를 삭제하시겠습니까?");
            if (!confirm.isConfirmed) return;

            await fetcher.put(`/api/inventory/inout/${selectedRow.id}`, {});  // ← delete에서 put으로 변경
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
            <Link href={`/inventory/inout/new/${selectedRow?.id}`}>
                <MyButton disabled={!selectedRow}>등록</MyButton>
            </Link>
            <Link href={`/inventory/inout/edit/${selectedRow?.id}`}>
                <MyButton disabled={!selectedRow} variant="success">
                    수정
                </MyButton>
            </Link>
            <MyButton
                variant="danger"
                disabled={!selectedRow}
                onClick={handleDelete}
            >
                삭제
            </MyButton>
        </span>
    );
}