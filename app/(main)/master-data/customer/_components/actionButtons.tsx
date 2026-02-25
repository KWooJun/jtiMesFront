"use client";

import Link from "next/link";
import MyButton from "@/components/ui/myButton";
import { useCustomerPage } from "../customerPageContext";
import { fetcher } from "@/libs/fetcher";
import { useAlert } from "@/hooks/useAlert";
import { mutate } from "swr";

export default function ActionButtons() {
    const { showError, showConfirm, showSuccess } = useAlert(); // ⭐️ showSuccess 추가
    const { selectedRow, setSelectedRow } = useCustomerPage();

    const handleDelete = async () => {
        try {
            const confirm = await showConfirm(`삭제하시겠습니까?`);
            if (!confirm.isConfirmed) return;

            await fetcher.delete(`/api/master-data/customer?id=${selectedRow?.id}`);
            await mutate("/api/master-data/customer");
            setSelectedRow(null);

            // ⭐️ 삭제 성공 알림 추가
            showSuccess("고객사가 성공적으로 삭제되었습니다.");
        } catch (error) {
            console.error("고객사 삭제 오류:", error);
            showError("고객사 삭제 실패");
        }
    };

    return (
        <span className="flex justify-end gap-2">
      <Link href="/master-data/customer/new">
        <MyButton>등록</MyButton>
      </Link>
      <Link href={`/master-data/customer/edit/${selectedRow?.id || ""}`}>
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