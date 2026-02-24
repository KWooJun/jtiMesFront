"use client";
import MyModal from "@/components/ui/myModal";
import { useRouter } from "next/navigation";
import Form2 from "../../../_forms/form2";
import { useProductPage } from "../../../productPageContext";
import { useEffect } from "react";

export default function EditProductModal() {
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
    <MyModal isOpen={true} onClose={handleClose} title="제품 수정">
      <Form2 />
    </MyModal>
  );
}
