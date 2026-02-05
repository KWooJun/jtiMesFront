"use client";

import { createContext, useContext, useState, ReactNode } from "react";

interface RepairHistoryContextType {
    selectedRow: any;
    setSelectedRow: (row: any) => void;
    selectedStoreId: number | null; // 추가
    setSelectedStoreId: (id: number | null) => void; // 추가
    selectedDetailRow: any; // Table2에서 선택한 행
    setSelectedDetailRow: (row: any) => void;
    clientFilters: any;
    setClientFilters: (filters: any) => void;
    facetedValues: any;
    setFacetedValues: (values: any) => void;
}

const RepairHistoryPageContext = createContext<RepairHistoryContextType | undefined>(undefined);

export function RepairHistoryPageProvider({ children }: { children: ReactNode }) {
    const [selectedRow, setSelectedRow] = useState<any>({});
    const [selectedStoreId, setSelectedStoreId] = useState<number | null>(null);
    const [selectedDetailRow, setSelectedDetailRow] = useState<any>({});
    const [clientFilters, setClientFilters] = useState<any>({});
    const [facetedValues, setFacetedValues] = useState<any>({});

    return (
        <RepairHistoryPageContext.Provider
            value={{
                selectedRow,
                setSelectedRow,
                selectedStoreId,
                setSelectedStoreId,
                selectedDetailRow,
                setSelectedDetailRow,
                clientFilters,
                setClientFilters,
                facetedValues,
                setFacetedValues
            }}
        >
            {children}
        </RepairHistoryPageContext.Provider>
    );
}

export function useRepairHistoryPage() {
    const context = useContext(RepairHistoryPageContext);
    if (!context) {
        throw new Error("useRepairHistoryPage must be used within RepairHistoryPageProvider");
    }
    return context;
}