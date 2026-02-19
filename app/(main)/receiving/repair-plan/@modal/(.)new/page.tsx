"use client";

import { useRouter } from "next/navigation";
import MyModal from "@/components/ui/myModal";
import Form1 from "../../_forms/form1";
import { useRepairPlanPage } from "../../context";
import { useEffect } from "react";

export default function NewModal() {
    console.log("등록 모달 렌더링됨!");
    const router = useRouter();
    const { setCloseModal } = useRepairPlanPage();

    const handleClose = () => {
        router.back();
    };

    useEffect(() => {
        console.log("등록 모달 마운트됨!");
        setCloseModal(() => handleClose);
        return () => setCloseModal(null);
    }, [setCloseModal]);

    return (
        <MyModal isOpen={true} onClose={handleClose} title="수리설계 등록">
            <Form1 />
        </MyModal>
    );
}