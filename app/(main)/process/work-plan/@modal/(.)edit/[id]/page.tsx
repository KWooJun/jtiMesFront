"use client";

import MyModal from "@/components/ui/myModal";
import { useRouter } from "next/navigation";
import Form2 from "../../../_forms/form2";

export default function EditWorkPlanModal() {
  const router = useRouter();

  const handleClose = () => {
    router.back();
  };

  return (
      <MyModal isOpen={true} onClose={handleClose} title="작업계획 수정">
        <Form2 />
      </MyModal>
  );
}