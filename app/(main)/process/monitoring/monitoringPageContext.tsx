"use client";

import {
    createContext,
    useContext,
    useState,
    Dispatch,
    SetStateAction,
} from "react";

interface MonitoringPageContextType {
    clientFilters: any;
    facetedValues: any;
    setFacetedValues: Dispatch<SetStateAction<any>>;
    onSearch: (filterData: any) => void;
    selectedRow: any;
    setSelectedRow: Dispatch<SetStateAction<any>>;
}

const MonitoringPageContext = createContext<MonitoringPageContextType | null>(null);

export function MonitoringPageProvider({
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
        <MonitoringPageContext.Provider value={value}>
            {children}
        </MonitoringPageContext.Provider>
    );
}

export function useMonitoringPage() {
    const context = useContext(MonitoringPageContext);
    if (!context) {
        throw new Error(
            "useMonitoringPage must be used within a MonitoringPageProvider"
        );
    }
    return context;
}
