"use client";

import { useRouter } from "next/navigation";
import MyModal from "@/components/ui/myModal";
import Form2 from "../../../_forms/form2";

export default function EditModal() {
  const router = useRouter();
  const handleClose = () => {
    router.back();
  };
  return (
    <MyModal isOpen={true} onClose={handleClose} title="자재품목 수정">
      <Form2 />
    </MyModal>
  );
}
