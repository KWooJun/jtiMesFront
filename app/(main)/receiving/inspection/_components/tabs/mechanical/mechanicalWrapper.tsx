"use client";

import MyButton from "@/components/ui/myButton";
import { createContext, useContext, useCallback, useState } from "react";
import { useAlert } from "@/hooks/useAlert";
import Asscy from "./asscy";

interface MechanicalContextType {
    registerSave: (id: string, saveFn: () => Promise<void>) => void;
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
            const promises = Array.from(saveFunctions.values()).map(fn => fn());
            await Promise.all(promises);
            showSuccess("기계적 검사가 모두 저장되었습니다.");
        } catch (error) {
            console.error("저장 오류:", error);
            showError("기계적 검사 저장에 실패했습니다.");
        }
    };

    return (
        <MechanicalContext.Provider value={{ registerSave }}>
            <div className="space-y-4 min-h-[800px]">
                <div className="flex justify-end mb-2">
                    <MyButton onClick={handleSaveAll}>전체 저장</MyButton>
                </div>
                {children}
                <Asscy />
            </div>
        </MechanicalContext.Provider>
    );
}