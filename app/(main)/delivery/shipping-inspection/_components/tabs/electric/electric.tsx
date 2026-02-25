"use client";

import { useRef } from "react";
import { useInspectionPage } from "../../../inspectionPageContext";
import { useAlert } from "@/hooks/useAlert";
import { fetcher } from "@/libs/fetcher";
import useSWR from "swr";
import { ElectricType } from "../../../types";

import Wind, { WindRef } from "./wind";
import Insulation, { InsulationRef } from "./insulation";
import Index, { IndexRef } from "./index";
import InsulationPressure, { InsulationPressureRef } from "./insulationPressure";
import AxialVoltage, { AxialVoltageRef } from "./axialVoltage";
import NoLoad, { NoLoadRef } from "./noLoad";
import Load, { LoadRef } from "./load";
import MyButton from "@/components/ui/myButton";

export default function Electric() {
    const { selectedRow } = useInspectionPage();
    const { showSuccess, showError, showConfirm } = useAlert();

    const windRef = useRef<WindRef>(null);
    const insulationRef = useRef<InsulationRef>(null);
    const indexRef = useRef<IndexRef>(null);
    const insulationPressureRef = useRef<InsulationPressureRef>(null);
    const axialVoltageRef = useRef<AxialVoltageRef>(null);
    const noLoadRef = useRef<NoLoadRef>(null);
    const loadRef = useRef<LoadRef>(null);

    const { mutate } = useSWR<ElectricType>(
        selectedRow ? `/api/delivery/delivery-inspection/electro/${selectedRow.id}` : null,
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
                ...windRef.current?.getFormData(),
                ...insulationRef.current?.getFormData(),
                ...indexRef.current?.getFormData(),
                ...insulationPressureRef.current?.getFormData(),
                ...axialVoltageRef.current?.getFormData(),
                ...noLoadRef.current?.getFormData(),
                ...loadRef.current?.getFormData(),
            };

            console.log("전송 데이터:", JSON.stringify(payload, null, 2));

            await fetcher.post("/api/delivery/delivery-inspection/electro", payload);
            showSuccess("전기적 검사 결과가 저장되었습니다.");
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
            const confirm = await showConfirm("전기적 검사 결과를 삭제하시겠습니까?");
            if (!confirm.isConfirmed) return;

            await fetcher.delete(`/api/delivery/delivery-inspection/electro/${selectedRow?.id}`);
            showSuccess("전기적 검사 결과가 삭제되었습니다.");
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
                <div><Wind ref={windRef} /></div>
                <div><Insulation ref={insulationRef} /></div>
                <div><Index ref={indexRef} /></div>
                <div><InsulationPressure ref={insulationPressureRef} /></div>
                <div><AxialVoltage ref={axialVoltageRef} /></div>
                <div><NoLoad ref={noLoadRef} /></div>
                <div><Load ref={loadRef} /></div>
            </div>
        </div>
    );
}