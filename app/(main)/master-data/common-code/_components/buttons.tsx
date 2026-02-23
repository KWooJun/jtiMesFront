"use client";

import MyButton from "@/components/ui/myButton";
import Link from "next/link";
import { useCommonCodePage } from "@/app/(main)/master-data/common-code/commonCodePageContext";  // ⭐️ 절대 경로
import { useAlert } from "@/hooks/useAlert";
import { fetcher } from "@/libs/fetcher";

export default function Buttons() {
    const { showSuccess, showError, showConfirm } = useAlert();
    const { selectedTree, selectedRow, setSelectedRow, refreshData } = useCommonCodePage();

    const handleDelete = async () => {
        try {
            const confirm = await showConfirm("삭제하시겠습니까?");
            if (!confirm.isConfirmed) return;

            await fetcher.delete(`/api/master-data/common-code/${selectedRow?.id}`);

            showSuccess("공통코드가 삭제되었습니다.");
            setSelectedRow(null);
            refreshData();  // ⭐️ 이게 triggerRefresh를 증가시킴

        } catch (error) {
            console.error("공통코드 삭제 오류:", error);
            showError("공통코드 삭제 실패");
        }
    };

    return (
        <span className="flex justify-end gap-2">
      <Link href={`/master-data/common-code/new/${selectedTree?.masterId}`}>
        <MyButton disabled={!selectedTree}>등록</MyButton>
      </Link>
      <Link href={`/master-data/common-code/edit/${selectedRow?.id}`}>
        <MyButton
            disabled={selectedTree?.name !== selectedRow?.commonGroup}
            variant="success"
        >
          수정
        </MyButton>
      </Link>
      <MyButton
          variant="danger"
          disabled={selectedTree?.name !== selectedRow?.commonGroup}
          onClick={handleDelete}
      >
        삭제
      </MyButton>
    </span>
    );
}