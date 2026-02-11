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
    selectedDetailRow: any;  // 추가
    setSelectedDetailRow: Dispatch<SetStateAction<any>>;  // 추가
}

const RepairHistoryPageContext = createContext<RepairHistoryPageContextType | null>(null);

export function RepairHistoryPageProvider({
                                              children,
                                          }: {
    children: React.ReactNode;
}) {
    const [selectedRow, setSelectedRow] = useState({});
    const [selectedDetailRow, setSelectedDetailRow] = useState(null);  // 추가
    const [clientFilters, setClientFilters] = useState({});
    const [facetedValues, setFacetedValues] = useState({});

    const onSearch = (filterData: any) => {
        console.log("필터 변경:", filterData);
        setClientFilters(filterData.client);
    };

    const value = {
        clientFilters,
        facetedValues,
        setFacetedValues,
        onSearch,
        selectedRow,
        setSelectedRow,
        selectedDetailRow,  // 추가
        setSelectedDetailRow,  // 추가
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