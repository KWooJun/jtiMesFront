"use client";

import MyButton from "@/components/ui/myButton";
import { createContext, useContext, useCallback, useState } from "react";
import { useAlert } from "@/hooks/useAlert";

interface ElectricContextType {
    registerSave: (id: string, saveFn: () => Promise<void>) => void;
}

const ElectricContext = createContext<ElectricContextType | null>(null);

export const useElectricSave = () => {
    const context = useContext(ElectricContext);
    if (!context) {
        throw new Error("useElectricSave must be used within ElectricWrapper");
    }
    return context;
};

export default function ElectricWrapper({ children }: { children: React.ReactNode }) {
    const { showSuccess, showError } = useAlert();
    const [saveFunctions, setSaveFunctions] = useState<Map<string, () => Promise<void>>>(new Map());

    const registerSave = useCallback((id: string, saveFn: () => Promise<void>) => {
        setSaveFunctions(prev => {
            const newMap = new Map(prev);
            newMap.set(id, saveFn);
            return newMap;
        });
    }, []);

    const handleSaveAll = async () => {
        try {
            // 모든 컴포넌트의 저장 함수 실행
            const promises = Array.from(saveFunctions.values()).map(fn => fn());
            await Promise.all(promises);
            showSuccess("전기적 검사가 모두 저장되었습니다.");
        } catch (error) {
            console.error("저장 오류:", error);
            showError("전기적 검사 저장에 실패했습니다.");
        }
    };

    return (
        <ElectricContext.Provider value={{ registerSave }}>
            <div className="space-y-4 min-h-[800px]">
                <div className="flex justify-end mb-2">
                    <MyButton onClick={handleSaveAll}>전체 저장</MyButton>
                </div>
                {children}
            </div>
        </ElectricContext.Provider>
    );
}