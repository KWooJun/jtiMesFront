// app/(main)/inventoryManage/materials/(.)delete/[id]/page.tsx
"use client";

import { useRouter } from "next/navigation";
import MyModal from "@/components/ui/myModal";
import Form3 from "../../../_forms/form3";
import { usePage } from "../../../context";
import { useEffect } from "react";

export default function Page() {
    const router = useRouter();
    const { setCloseModal } = usePage();

    const handleClose = () => {
        router.back();
    };

    useEffect(() => {
        setCloseModal(() => handleClose);
        return () => setCloseModal(null);
    }, [setCloseModal]);

    return (
        <MyModal isOpen={true} onClose={handleClose} title="자재품목 삭제">
            <Form3 />
        </MyModal>
    );
}