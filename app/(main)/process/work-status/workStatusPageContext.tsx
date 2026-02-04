"use client";

import { createContext, useContext, useState, ReactNode } from "react";

interface WorkStatusContextType {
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

const WorkStatusPageContext = createContext<WorkStatusContextType | undefined>(undefined);

export function WorkStatusPageProvider({ children }: { children: ReactNode }) {
    const [selectedRow, setSelectedRow] = useState<any>({});
    const [selectedStoreId, setSelectedStoreId] = useState<number | null>(null);
    const [selectedDetailRow, setSelectedDetailRow] = useState<any>({});
    const [clientFilters, setClientFilters] = useState<any>({});
    const [facetedValues, setFacetedValues] = useState<any>({});

    return (
        <WorkStatusPageContext.Provider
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
        </WorkStatusPageContext.Provider>
    );
}

export function useWorkStatusPage() {
    const context = useContext(WorkStatusPageContext);
    if (!context) {
        throw new Error("useWorkStatusPage must be used within WorkStatusPageProvider");
    }
    return context;
}