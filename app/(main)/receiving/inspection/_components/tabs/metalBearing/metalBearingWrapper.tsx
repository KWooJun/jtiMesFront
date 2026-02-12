"use client";

import MyButton from "@/components/ui/myButton";
import { createContext, useContext, useCallback, useState } from "react";
import { useAlert } from "@/hooks/useAlert";
import { usePage } from "../../../context";
import { fetcher } from "@/libs/fetcher";

interface MetalBearingContextType {
    registerSave: (id: string, saveFn: () => Promise<void>) => void;
    registerMutate: (id: string, mutateFn: () => Promise<void>) => void;
}

const MetalBearingContext = createContext<MetalBearingContextType | null>(null);

export const useMetalBearingSave = () => {
    const context = useContext(MetalBearingContext);
    if (!context) {
        throw new Error("useMetalBearingSave must be used within MetalBearingWrapper");
    }
    return context;
};

export default function MetalBearingWrapper({ children }: { children: React.ReactNode }) {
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
            showSuccess("메탈 베어링 검사가 모두 저장되었습니다.");
        } catch (error) {
            console.error("저장 오류:", error);
            showError("메탈 베어링 검사 저장에 실패했습니다.");
        }
    };

    const handleDelete = async () => {
        if (!selectedRow?.id) {
            showError("입고 정보를 먼저 선택해주세요.");
            return;
        }

        try {
            const confirm = await showConfirm("메탈 베어링 검사 데이터를 모두 삭제하시겠습니까?");
            if (!confirm.isConfirmed) return;

            await fetcher.delete(`/api/receiving/inspection/metalBearing/${selectedRow.id}`);

            showSuccess("메탈 베어링 검사가 삭제되었습니다.");

            // 모든 컴포넌트의 mutate 함수 호출
            const promises = Array.from(mutateFunctions.values()).map(fn => fn());
            await Promise.all(promises);
        } catch (error) {
            console.error("삭제 오류:", error);
            showError("메탈 베어링 검사 삭제에 실패했습니다.");
        }
    };

    return (
        <MetalBearingContext.Provider value={{ registerSave, registerMutate }}>
            <div className="space-y-4 min-h-[800px]">
                <div className="flex justify-end gap-2 mb-4">
                    <MyButton variant="danger" onClick={handleDelete} disabled={!selectedRow?.id}>
                        삭제
                    </MyButton>
                    <MyButton onClick={handleSaveAll}>전체 저장</MyButton>
                </div>
                {children}
            </div>
        </MetalBearingContext.Provider>
    );
}