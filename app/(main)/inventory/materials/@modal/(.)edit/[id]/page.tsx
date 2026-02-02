"use client";

import { useRouter } from "next/navigation";
import MyModal from "@/components/ui/myModal";
import Form2 from "../../../_forms/form2";
import { usePage } from "../../../context";
import { useEffect } from "react";

export default function EditModal() {
  const router = useRouter();
  const { setCloseModal } = usePage();  // ← 추가

  const handleClose = () => {
    router.back();
  };

  // 모달이 열릴 때 closeModal 함수 등록
  useEffect(() => {
    setCloseModal(() => handleClose);
    return () => setCloseModal(null);  // 모달 닫힐 때 정리
  }, [setCloseModal]);

  return (
      <MyModal isOpen={true} onClose={handleClose} title="자재품목 수정">
        <Form2 />
      </MyModal>
  );
}