"use client";

import MyButton from "@/components/ui/myButton";
import { useAlert } from "@/hooks/useAlert";
import { fetcher } from "@/libs/fetcher";
import Link from "next/link";
import { useProductPage } from "../productPageContext";

export default function Buttons() {
  const { showError, showConfirm, showSuccess } = useAlert();
  const { selectedRow, setSelectedRow, refreshData } = useProductPage();

  const handleDelete = async () => {
    try {
      const confirm = await showConfirm("삭제하시겠습니까?");
      if (!confirm.isConfirmed) return;
      await fetcher.delete(`/api/master-data/product/${selectedRow?.id}`);
      showSuccess("제품이 삭제되었습니다.");
      setSelectedRow(null);
      refreshData();
    } catch (error) {
      showError(error instanceof Error ? error.message : "제품 삭제 실패");
    }
  };

  return (
    <span className="flex justify-end gap-2">
      <Link href="/master-data/product/new">
        <MyButton>등록</MyButton>
      </Link>
      <Link href={`/master-data/product/edit/${selectedRow?.id || ""}`}>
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
