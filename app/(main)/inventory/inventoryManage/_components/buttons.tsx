"use client";

import MyButton from "@/components/ui/myButton";
import Link from "next/link";
import { useTransactionPage } from "../context";
import { useAlert } from "@/hooks/useAlert";
import { fetcher } from "@/libs/fetcher";

export default function Buttons() {
    const { showSuccess, showError, showConfirm } = useAlert();
    const { selectedMaterial, selectedRow, setSelectedRow, refreshData } = useTransactionPage();

    const handleDelete = async () => {
        try {
            if (!selectedRow?.id) {
                showError("삭제할 수불 내역을 선택하세요.");
                return;
            }

            const confirm = await showConfirm("수불 내역을 삭제하시겠습니까?");
            if (!confirm.isConfirmed) return;

            await fetcher.delete(`/api/inventory/inventoryManage/${selectedRow.id}`);
            showSuccess("수불 내역이 삭제되었습니다.");
            setSelectedRow(null);
            refreshData();
        } catch (error) {
            console.error("수불 내역 삭제 오류:", error);
            showError("수불 내역 삭제 실패");
        }
    };

    return (
        <span className="flex justify-end gap-2">
            <Link href="/inventory/inventoryManage/new">
                <MyButton disabled={!selectedMaterial}>등록</MyButton>
            </Link>
            <Link href={`/inventory/inventoryManage/edit/${selectedRow?.id}`}>
                <MyButton
                    disabled={!selectedRow || !selectedMaterial}
                    variant="success"
                >
                    수정
                </MyButton>
            </Link>
            <MyButton
                variant="danger"
                disabled={!selectedRow || !selectedMaterial}
                onClick={handleDelete}
            >
                삭제
            </MyButton>
        </span>
    );
}