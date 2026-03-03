"use client";

import { useRouter } from "next/navigation";
import MyModal from "@/components/ui/myModal";
import Form2 from "../../../_forms/form2";
import { useInoutPage } from "../../../context";
import { useEffect } from "react";

export default function Page() {
  const router = useRouter();
  const { setCloseModal } = useInoutPage();

  const handleClose = () => {
    router.back();
  };

  useEffect(() => {
    setCloseModal(() => handleClose);
    return () => setCloseModal(null);
  }, [setCloseModal]);

  return (
      <MyModal isOpen={true} onClose={handleClose} title="입출고 수정">
        <Form2 />
      </MyModal>
  );
}