"use client";

import MyButton from "@/components/ui/myButton";
import Link from "next/link";
import { usePage } from "../context";
import { fetcher } from "@/libs/fetcher";
import {useAlert} from "@/hooks/useAlert";

export default function Buttons() {
    const { selectedRow, setSelectedRow, refreshData } = usePage();
    const { showSuccess, showError, showConfirm } = useAlert();

    const handleDelete = async () => {
        try {
            console.log("🔍 전체 selectedRow:", selectedRow);
            console.log("🔍 selectedRow?.id:", selectedRow?.id);
            console.log("🔍 typeof selectedRow?.id:", typeof selectedRow?.id);

            if (!selectedRow?.id) {
                showError("삭제할 입고정보를 선택하세요.");
                return;
            }

            const confirm = await showConfirm("입고정보를 삭제하시겠습니까?");
            if (!confirm.isConfirmed) return;

            const url = `/api/receiving/register/${selectedRow.id}`;
            console.log("🔍 DELETE 요청 URL:", url);

            await fetcher.delete(url);

            showSuccess("입고정보가 삭제되었습니다.");
            setSelectedRow(null);
            refreshData();

        } catch (error: any) {
            console.error("입고정보 삭제 오류:", error);
            console.error("에러 상세:", error.message);
            showError("입고정보 삭제 실패");
        }
    };

    return (
        <span className="flex justify-end gap-2">
      <Link href={"/receiving/register/new"}>
        <MyButton>등록</MyButton>
      </Link>

      <Link href={`/receiving/register/edit/${selectedRow?.id || ''}`}>
        <MyButton variant="success" disabled={!selectedRow?.id}>
          수정
        </MyButton>
      </Link>

      <MyButton
          variant="danger"
          disabled={!selectedRow?.id}
          onClick={handleDelete}
      >
        삭제
      </MyButton>
    </span>
    );
}