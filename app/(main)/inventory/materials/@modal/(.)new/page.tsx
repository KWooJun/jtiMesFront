"use client";

import { useRouter } from "next/navigation";
import MyModal from "@/components/ui/myModal";
import Form1 from "../../_forms/form1";
import { usePage } from "../../context";
import { useEffect } from "react";

export default function NewModal() {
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
      <MyModal isOpen={true} onClose={handleClose} title="자재품목 등록">
        <Form1 />
      </MyModal>
  );
}