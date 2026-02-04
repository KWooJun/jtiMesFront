"use client";

import MyButton from "@/components/ui/myButton";
import Link from "next/link";
import { usePage } from "../context";
import { useAlert } from "@/hooks/useAlert";
import { fetcher } from "@/libs/fetcher";

export default function Buttons() {
    const { showSuccess, showError, showConfirm } = useAlert();
    const { selectedRow, setSelectedRow, refreshData } = usePage();

    const handleDelete = async () => {
        try {
            if (!selectedRow?.id) {
                showError("삭제할 자재를 선택하세요.");
                return;
            }

            const confirm = await showConfirm("자재를 삭제하시겠습니까?");
            if (!confirm.isConfirmed) return;

            await fetcher.delete(`/api/inventory/materials/${selectedRow.id}`);
            showSuccess("자재가 삭제되었습니다.");
            setSelectedRow(null);
            refreshData();
        } catch (error) {
            console.error("자재 삭제 오류:", error);
            showError("자재 삭제 실패");
        }
    };

    return (
        <span className="flex justify-end gap-2">
            <Link href="/inventory/materials/new">
                <MyButton>등록</MyButton>
            </Link>
            <Link href={`/inventory/materials/edit/${selectedRow?.id}`}>
                <MyButton variant="success" disabled={!selectedRow}>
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