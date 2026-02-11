"use client";

import { useRef } from "react";
import { useInspectionPage } from "../../../inspectionPageContext";
import { useAlert } from "@/hooks/useAlert";
import { fetcher } from "@/libs/fetcher";
import useSWR from "swr";
import { TempType } from "../../../types";

import WindSensor, { WindSensorRef } from "./windSensor";
import BearingSensor, { BearingSensorRef } from "./bearingSensor";
import Heater, { HeaterRef } from "./heater";
import MyButton from "@/components/ui/myButton";

export default function Temp() {
    const { selectedRow } = useInspectionPage();
    const { showSuccess, showError, showConfirm } = useAlert();

    const windSensorRef = useRef<WindSensorRef>(null);
    const bearingSensorRef = useRef<BearingSensorRef>(null);
    const heaterRef = useRef<HeaterRef>(null);

    const { mutate } = useSWR<TempType>(
        selectedRow ? `/api/delivery/delivery-inspection/temp/${selectedRow.id}` : null,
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
                ...windSensorRef.current?.getFormData(),
                ...bearingSensorRef.current?.getFormData(),
                ...heaterRef.current?.getFormData(),
            };

            console.log("전송 데이터:", JSON.stringify(payload, null, 2));

            await fetcher.post("/api/delivery/delivery-inspection/temp", payload);
            showSuccess("온도 검사 결과가 저장되었습니다.");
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
            const confirm = await showConfirm("온도 검사 결과를 삭제하시겠습니까?");
            if (!confirm.isConfirmed) return;

            await fetcher.delete(`/api/delivery/delivery-inspection/temp/${selectedRow?.id}`);
            showSuccess("온도 검사 결과가 삭제되었습니다.");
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
                <div><WindSensor ref={windSensorRef} /></div>
                <div><BearingSensor ref={bearingSensorRef} /></div>
                <div><Heater ref={heaterRef} /></div>
            </div>
        </div>
    );
}