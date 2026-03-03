"use client";

import { useRouter } from "next/navigation";
import MyModal from "@/components/ui/myModal";
import Form1 from "../../_forms/form1";
import { useInoutPage } from "../../context";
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
        <MyModal isOpen={true} onClose={handleClose} title="입출고 등록">
            <Form1 />
        </MyModal>
    );
}