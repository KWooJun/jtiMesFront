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
                showError("삭제할 입출고 내역을 선택하세요.");
                return;
            }

            const confirm = await showConfirm("선택한 입출고 내역을 삭제하시겠습니까?");
            if (!confirm.isConfirmed) return;

            // API 라우트 없이 직접 백엔드로 요청
            await fetcher.delete(`/api/inventory/inventoryManage/${selectedRow.id}`);

            showSuccess("입출고 내역이 삭제되었습니다.");
            setSelectedRow(null);
            refreshData();
        } catch (error) {
            console.error("삭제 오류:", error);
            showError("삭제에 실패했습니다.");
        }
    };

    return (
        <span className="flex justify-end gap-2">
            <Link href="/inventory/inout/new">
                <MyButton>등록</MyButton>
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