"use client";

import { useRouter } from "next/navigation";
// import Form1 from "../../_forms/form1";
import MyModal from "@/components/ui/myModal";
import Form1 from "../../_forms/form1";

export default function NewModal() {
  const router = useRouter();
  const handleClose = () => {
    router.back();
  };
  return (
    <MyModal isOpen={true} onClose={handleClose} title="자재품목 등록">
      <Form1 />
    </MyModal>
  );
}
