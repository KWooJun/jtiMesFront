"use client";

import MyButton from "@/components/ui/myButton";
import { createContext, useContext, useCallback, useState } from "react";
import { useAlert } from "@/hooks/useAlert";
import Asscy from "./asscy";
import { usePage } from "../../../context";
import { fetcher } from "@/libs/fetcher";

interface MechanicalContextType {
    registerSave: (id: string, saveFn: () => Promise<void>) => void;
    registerMutate: (id: string, mutateFn: () => Promise<void>) => void;
}

const MechanicalContext = createContext<MechanicalContextType | null>(null);

export const useMechanicalSave = () => {
    const context = useContext(MechanicalContext);
    if (!context) {
        throw new Error("useMechanicalSave must be used within MechanicalWrapper");
    }
    return context;
};

export default function MechanicalWrapper({ children }: { children: React.ReactNode }) {
    const { showSuccess, showError, showConfirm } = useAlert();
    const { selectedRow } = usePage();
    const [saveFunctions, setSaveFunctions] = useState<Map<string, () => Promise<void>>>(new Map());
    const [mutateFunctions, setMutateFunctions] = useState<Map<string, () => Promise<void>>>(new Map());

    const registerSave = useCallback((id: string, saveFn: () => Promise<void>) => {
        setSaveFunctions(prev => {
            const newMap = new Map(prev);
            newMap.set(id, saveFn);
            return newMap;
        });
    }, []);

    const registerMutate = useCallback((id: string, mutateFn: () => Promise<void>) => {
        setMutateFunctions(prev => {
            const newMap = new Map(prev);
            newMap.set(id, mutateFn);
            return newMap;
        });
    }, []);

    const handleSaveAll = async () => {
        try {
            const promises = Array.from(saveFunctions.values()).map(fn => fn());
            await Promise.all(promises);
            showSuccess("기계적 검사가 모두 저장되었습니다.");
        } catch (error) {
            console.error("저장 오류:", error);
            showError("기계적 검사 저장에 실패했습니다.");
        }
    };

    const handleDelete = async () => {
        if (!selectedRow?.id) {
            showError("입고 정보를 먼저 선택해주세요.");
            return;
        }

        try {
            const confirm = await showConfirm("기계적 검사 데이터를 모두 삭제하시겠습니까?");
            if (!confirm.isConfirmed) return;

            await fetcher.delete(`/api/receiving/inspection/mechanical/${selectedRow.id}`);

            showSuccess("기계적 검사가 삭제되었습니다.");

            // 등록된 모든 mutate 함수 호출
            const promises = Array.from(mutateFunctions.values()).map(fn => fn());
            await Promise.all(promises);
        } catch (error) {
            console.error("삭제 오류:", error);
            showError("기계적 검사 삭제에 실패했습니다.");
        }
    };

    return (
        <MechanicalContext.Provider value={{ registerSave, registerMutate }}>
            <div className="space-y-4 min-h-[800px]">
                <div className="flex justify-end gap-2 mb-2">
                    <MyButton variant="danger" onClick={handleDelete} disabled={!selectedRow?.id}>
                        삭제
                    </MyButton>
                    <MyButton onClick={handleSaveAll}>전체 저장</MyButton>
                </div>
                {children}
                <Asscy />
            </div>
        </MechanicalContext.Provider>
    );
}