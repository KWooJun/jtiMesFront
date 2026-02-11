"use client";

import {
    createContext,
    useContext,
    useState,
    Dispatch,
    SetStateAction,
} from "react";

interface DashboardPageContextType {
    clientFilters: any;
    facetedValues: any;
    setFacetedValues: Dispatch<SetStateAction<any>>;
    onSearch: (filterData: any) => void;
    selectedRow: any;
    setSelectedRow: Dispatch<SetStateAction<any>>;
}

const DashboardPageContext = createContext<DashboardPageContextType | null>(null);

export function DashboardPageProvider({
                                           children,
                                       }: {
    children: React.ReactNode;
}) {
    const [selectedRow, setSelectedRow] = useState({});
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
    };

    return (
        <DashboardPageContext.Provider value={value}>
            {children}
        </DashboardPageContext.Provider>
    );
}

export function useDashboardPage() {
    const context = useContext(DashboardPageContext);
    if (!context) {
        throw new Error(
            "useDashboardPage must be used within a DashboardPageProvider"
        );
    }
    return context;
}
