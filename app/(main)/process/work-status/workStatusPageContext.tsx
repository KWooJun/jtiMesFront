"use client";

import { createContext, useContext, useState, ReactNode, useCallback } from "react";

interface WorkStatusContextType {
    selectedRow: any;
    setSelectedRow: (row: any) => void;
    selectedStoreId: number | null;
    setSelectedStoreId: (id: number | null) => void;
    selectedDetailRow: any;
    setSelectedDetailRow: (row: any) => void;
    clientFilters: any;
    setClientFilters: (filters: any) => void;
    facetedValues: any;
    setFacetedValues: (values: any) => void;
    // 검색 관련
    searchParams: Record<string, any>;
    setSearchParams: (params: Record<string, any>) => void;
    searchTrigger: number;
    onSearch: (params?: Record<string, any>) => void;
    onReset: () => void;
}

const WorkStatusPageContext = createContext<WorkStatusContextType | undefined>(undefined);

export function WorkStatusPageProvider({ children }: { children: ReactNode }) {
    const [selectedRow, setSelectedRow] = useState<any>({});
    const [selectedStoreId, setSelectedStoreId] = useState<number | null>(null);
    const [selectedDetailRow, setSelectedDetailRow] = useState<any>({});
    const [clientFilters, setClientFilters] = useState<any>({});
    const [facetedValues, setFacetedValues] = useState<any>({});
    const [searchParams, setSearchParams] = useState<Record<string, any>>({});
    const [searchTrigger, setSearchTrigger] = useState<number>(0);

    const onSearch = useCallback((filterData?: any) => {
        if (filterData) {
            setClientFilters(filterData.client || {});
            setSearchParams(filterData.server || {});
        }
        // 필터 변경 시 선택 상태 초기화
        setSelectedRow({});
        setSelectedStoreId(null);
        setSelectedDetailRow({});
        setSearchTrigger((prev) => prev + 1);
    }, []);

    const onReset = useCallback(() => {
        setSearchParams({});
        setSearchTrigger((prev) => prev + 1);
    }, []);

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
                setFacetedValues,
                searchParams,
                setSearchParams,
                searchTrigger,
                onSearch,
                onReset,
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