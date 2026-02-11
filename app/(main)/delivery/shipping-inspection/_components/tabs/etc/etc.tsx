"use client";

import { useRef } from "react";
import { useInspectionPage } from "../../../inspectionPageContext";
import { useAlert } from "@/hooks/useAlert";
import { fetcher } from "@/libs/fetcher";
import useSWR from "swr";
import { EtcType } from "../../../types";

import Visual, { VisualRef } from "./visual";
import Noise, { NoiseRef } from "./noise";
import MyButton from "@/components/ui/myButton";

export default function Etc() {
    const { selectedRow } = useInspectionPage();
    const { showSuccess, showError, showConfirm } = useAlert();

    const visualRef = useRef<VisualRef>(null);
    const noiseRef = useRef<NoiseRef>(null);

    const { mutate } = useSWR<EtcType>(
        selectedRow ? `/api/delivery/delivery-inspection/etc/${selectedRow.id}` : null,
        fetcher.get,
    );

    const handleSaveAll = async () => {
        if (!selectedRow?.id) {
            showError("출고 정보를 먼저 선택해주세요.");
            return;
        }

        try {
            const payload = {
                deliveryId: Number(selectedRow.id),
                ...visualRef.current?.getFormData(),
                ...noiseRef.current?.getFormData(),
            };

            console.log("전송 데이터:", JSON.stringify(payload, null, 2));

            await fetcher.post("/api/delivery/delivery-inspection/etc", payload);
            showSuccess("기타 검사 결과가 저장되었습니다.");
            await mutate();
        } catch (error) {
            console.error("저장 에러:", error);
            showError("검사 결과 저장에 실패했습니다.");
        }
    };

    const handleDeleteAll = async () => {
        if (!selectedRow?.id) {
            showError("출고 정보를 먼저 선택해주세요.");
            return;
        }

        try {
            const confirm = await showConfirm("기타 검사 결과를 삭제하시겠습니까?");
            if (!confirm.isConfirmed) return;

            await fetcher.delete(`/api/delivery/delivery-inspection/etc/${selectedRow?.id}`);
            showSuccess("기타 검사 결과가 삭제되었습니다.");
            await mutate();
        } catch (error) {
            console.error("삭제 에러:", error);
            showError("검사 결과 삭제에 실패했습니다.");
        }
    };

    return (
        <div className="space-y-2">
            <div className="flex justify-end gap-2 mb-2">
                <MyButton onClick={handleSaveAll} variant={"primary"}>저장</MyButton>
                <MyButton onClick={handleDeleteAll} variant={"danger"}>삭제</MyButton>
            </div>
            <div className="flex flex-col gap-4">
                <div><Noise ref={noiseRef} /></div>
                <div><Visual ref={visualRef} /></div>
            </div>
        </div>
    );
}