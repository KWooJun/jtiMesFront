"use client";

import MyModal from "@/components/ui/myModal";
import { useRouter } from "next/navigation";
import Form2 from "../../../_forms/form2";
import { useCommonCodePage } from "../../../commonCodePageContext";  // ⭐️ 추가
import { useEffect } from "react";  // ⭐️ 추가

export default function NewCommonCodeModal() {
  const router = useRouter();
  const { setCloseModal } = useCommonCodePage();  // ⭐️ 추가

  const handleClose = () => {
    router.back();
  };

  // ⭐️ 모달이 열릴 때 closeModal 함수 등록
  useEffect(() => {
    setCloseModal(() => handleClose);

    return () => {
      setCloseModal(null);
    };
  }, [setCloseModal]);

  return (
      <MyModal isOpen={true} onClose={handleClose} title="공통코드 수정">
        <Form2 />
      </MyModal>
  );
}