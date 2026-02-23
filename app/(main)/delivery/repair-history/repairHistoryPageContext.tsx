"use client";

import {
    createContext,
    useContext,
    useState,
    Dispatch,
    SetStateAction,
} from "react";

interface RepairHistoryPageContextType {
    clientFilters: any;
    facetedValues: any;
    setFacetedValues: Dispatch<SetStateAction<any>>;
    onSearch: (filterData: any) => void;
    selectedRow: any;
    setSelectedRow: Dispatch<SetStateAction<any>>;
    selectedStoreId: number | null;
    setSelectedStoreId: Dispatch<SetStateAction<number | null>>;
    selectedDetailRow: any;
    setSelectedDetailRow: Dispatch<SetStateAction<any>>;
}

const RepairHistoryPageContext = createContext<RepairHistoryPageContextType | null>(null);

export function RepairHistoryPageProvider({
                                              children,
                                          }: {
    children: React.ReactNode;
}) {
    const [selectedRow, setSelectedRow] = useState({});
    const [selectedStoreId, setSelectedStoreId] = useState<number | null>(null);
    const [selectedDetailRow, setSelectedDetailRow] = useState({});
    const [clientFilters, setClientFilters] = useState({});
    const [facetedValues, setFacetedValues] = useState({});

    const onSearch = (filterData: any) => {
        console.log("필터 변경:", filterData);
        setClientFilters(filterData.client);
        // 필터 변경 시 선택 상태 초기화
        setSelectedRow({});
        setSelectedStoreId(null);
        setSelectedDetailRow({});
    };

    const value = {
        clientFilters,
        facetedValues,
        setFacetedValues,
        onSearch,
        selectedRow,
        setSelectedRow,
        selectedStoreId,
        setSelectedStoreId,
        selectedDetailRow,
        setSelectedDetailRow,
    };

    return (
        <RepairHistoryPageContext.Provider value={value}>
            {children}
        </RepairHistoryPageContext.Provider>
    );
}

export function useRepairHistoryPage() {
    const context = useContext(RepairHistoryPageContext);
    if (!context) {
        throw new Error(
            "useRepairHistoryPage must be used within a RepairHistoryPageProvider"
        );
    }
    return context;
}