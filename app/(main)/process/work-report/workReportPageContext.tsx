"use client";

import {
    createContext,
    useContext,
    useState,
    Dispatch,
    SetStateAction,
} from "react";

interface WorkReportPageContextType {
    clientFilters: any;
    facetedValues: any;
    setFacetedValues: Dispatch<SetStateAction<any>>;
    onSearch: (filterData: any) => void;
    selectedRow: any;
    setSelectedRow: Dispatch<SetStateAction<any>>;
}

const WorkReportPageContext = createContext<WorkReportPageContextType | null>(null);

export function WorkReportPageProvider({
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
        <WorkReportPageContext.Provider value={value}>
            {children}
        </WorkReportPageContext.Provider>
    );
}

export function useWorkReportPage() {
    const context = useContext(WorkReportPageContext);
    if (!context) {
        throw new Error(
            "useWorkReportPage must be used within a WorkReportPageProvider"
        );
    }
    return context;
}
