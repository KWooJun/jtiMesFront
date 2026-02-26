"use client";

import MyButton from "@/components/ui/myButton";
import Link from "next/link";
import { useTransactionPage } from "../context";
import { useAlert } from "@/hooks/useAlert";
import { fetcher } from "@/libs/fetcher";
import useSWR from "swr";
import { MaterialTransactionType } from "../types";

export default function Buttons() {
    const { showSuccess, showError, showConfirm } = useAlert();
    const {
        selectedMaterial,
        selectedRow,
        setSelectedRow,
        refreshData,
        isLatestTransaction
    } = useTransactionPage();

    // 현재 선택된 자재의 수불 내역 가져오기
    const { data: transactions } = useSWR<MaterialTransactionType[]>(
        selectedMaterial?.id
            ? `/api/inventory/inventoryManage?materialId=${selectedMaterial.id}`
            : null,
        fetcher.get,
    );

    // 삭제 가능 여부 확인
    const canDelete = selectedRow && transactions
        ? isLatestTransaction(selectedRow, transactions)
        : false;

    const handleDelete = async () => {
        try {
            if (!selectedRow?.id) {
                showError("삭제할 수불 내역을 선택하세요.");
                return;
            }

            if (!canDelete) {
                showError("최신 수불 내역만 삭제할 수 있습니다.");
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
                disabled={!selectedRow || !selectedMaterial || !canDelete}
                onClick={handleDelete}
            >
                삭제
            </MyButton>
        </span>
    );
}