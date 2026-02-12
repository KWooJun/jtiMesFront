"use client";

import Link from "next/link";
import MyButton from "@/components/ui/myButton";
import { useProductInPage } from "../productInPageContext";
import { fetcher } from "@/libs/fetcher";
import { useAlert } from "@/hooks/useAlert";
import { mutate } from "swr";

export default function ActionButtons() {
    const { showError, showConfirm, showSuccess } = useAlert();
    const { selectedRow, setSelectedRow } = useProductInPage();

    const handleDelete = async () => {
        try {
            const confirm = await showConfirm(`삭제하시겠습니까?`);
            if (!confirm.isConfirmed) return;
            await fetcher.delete(`/api/pop/product-inout/in/${selectedRow?.id}`);
            await mutate("/api/pop/product-inout/in");
            setSelectedRow(null);
            showSuccess("제품입고가 성공적으로 삭제되었습니다.");
        } catch (error) {
            console.error("제품입고 삭제 오류:", error);
            showError("제품입고 삭제 실패");
        }
    };

    return (
        <span className="flex justify-end gap-2">
      <Link href="/pop/product-inout/in/new">
        <MyButton>등록</MyButton>
      </Link>
      <Link href={`/pop/product-inout/in/edit/${selectedRow?.id || ""}`}>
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
