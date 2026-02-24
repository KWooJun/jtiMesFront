"use client";
import MyModal from "@/components/ui/myModal";
import Form1 from "../../_forms/form1";
import { useRouter } from "next/navigation";
import { useProductPage } from "../../productPageContext";
import { useEffect } from "react";

export default function NewProductModal() {
  const router = useRouter();
  const { setCloseModal } = useProductPage();

  const handleClose = () => {
    router.back();
  };

  useEffect(() => {
    setCloseModal(() => handleClose);
    return () => {
      setCloseModal(null);
    };
  }, [setCloseModal]);

  return (
    <MyModal isOpen={true} onClose={handleClose} title="제품 등록">
      <Form1 />
    </MyModal>
  );
}
