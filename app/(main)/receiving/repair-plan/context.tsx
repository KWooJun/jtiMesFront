"use client";

import {
    createContext,
    useContext,
    useState,
    Dispatch,
    SetStateAction,
} from "react";
import { RepairPlanWithOutsourcingType } from "./types";

interface RepairPlanPageContextType {
    selectedRow: RepairPlanWithOutsourcingType | null;
    setSelectedRow: Dispatch<SetStateAction<RepairPlanWithOutsourcingType | null>>;
    refreshData: () => void;
    triggerRefresh: number;
    closeModal: (() => void) | null;
    setCloseModal: Dispatch<SetStateAction<(() => void) | null>>;
}

const RepairPlanPageContext = createContext<RepairPlanPageContextType | null>(null);

export function RepairPlanPageProvider({
                                           children,
                                       }: {
    children: React.ReactNode;
}) {
    const [selectedRow, setSelectedRow] = useState<RepairPlanWithOutsourcingType | null>(null);
    const [triggerRefresh, setTriggerRefresh] = useState(0);
    const [closeModal, setCloseModal] = useState<(() => void) | null>(null);

    const refreshData = () => {
        setTriggerRefresh(prev => prev + 1);
    };

    const value = {
        selectedRow,
        setSelectedRow,
        refreshData,
        triggerRefresh,
        closeModal,
        setCloseModal,
    };

    return (
        <RepairPlanPageContext.Provider value={value}>
            {children}
        </RepairPlanPageContext.Provider>
    );
}

export function useRepairPlanPage() {
    const context = useContext(RepairPlanPageContext);
    if (!context) {
        throw new Error(
            "useRepairPlanPage must be used within a RepairPlanPageProvider",
        );
    }
    return context;
}