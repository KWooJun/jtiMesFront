"use client";

import {
    createContext,
    useContext,
    useState,
    Dispatch,
    SetStateAction,
} from "react";

interface QualityAnalysisPageContextType {
    clientFilters: any;
    facetedValues: any;
    setFacetedValues: Dispatch<SetStateAction<any>>;
    onSearch: (filterData: any) => void;
    selectedRow: any;
    setSelectedRow: Dispatch<SetStateAction<any>>;
}

const QualityAnalysisPageContext = createContext<QualityAnalysisPageContextType | null>(null);

export function QualityAnalysisPageProvider({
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
        <QualityAnalysisPageContext.Provider value={value}>
            {children}
        </QualityAnalysisPageContext.Provider>
    );
}

export function useQualityAnalysisPage() {
    const context = useContext(QualityAnalysisPageContext);
    if (!context) {
        throw new Error(
            "useQualityAnalysisPage must be used within a QualityAnalysisPageProvider"
        );
    }
    return context;
}
