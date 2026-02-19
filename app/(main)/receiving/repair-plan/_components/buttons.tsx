"use client";

import MyButton from "@/components/ui/myButton";
import Link from "next/link";
import { useRepairPlanPage } from "../context";
import { useAlert } from "@/hooks/useAlert";
import { fetcher } from "@/libs/fetcher";

export default function Buttons() {
    const { showSuccess, showError, showConfirm } = useAlert();
    const { selectedRow, setSelectedRow, refreshData } = useRepairPlanPage();

    const handleDelete = async () => {
        try {
            if (!selectedRow?.id) {
                showError("삭제할 수리설계를 선택하세요.");
                return;
            }

            const confirm = await showConfirm("수리설계를 삭제하시겠습니까?");
            if (!confirm.isConfirmed) return;

            await fetcher.delete(`/api/receiving/repair-plan/${selectedRow.id}`);
            showSuccess("수리설계가 삭제되었습니다.");
            setSelectedRow(null);
            refreshData();
        } catch (error) {
            console.error("수리설계 삭제 오류:", error);
            showError("수리설계 삭제 실패");
        }
    };

    // 등록 버튼 클릭 시 selectedRow 초기화
    const handleAddClick = () => {
        setSelectedRow(null);
    };

    return (
        <span className="flex justify-end gap-2">
            <Link href="/receiving/repair-plan/new" onClick={handleAddClick}>
                <MyButton>등록</MyButton>
            </Link>
            <Link href={`/receiving/repair-plan/edit/${selectedRow?.id}`}>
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