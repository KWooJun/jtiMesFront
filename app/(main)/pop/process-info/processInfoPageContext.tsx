"use client";

import {
    createContext,
    useContext,
    useState,
    Dispatch,
    SetStateAction,
} from "react";

interface ProcessInfoPageContextType {
    clientFilters: any;
    facetedValues: any;
    setFacetedValues: Dispatch<SetStateAction<any>>;
    onSearch: (filterData: any) => void;
    selectedRow: any;
    setSelectedRow: Dispatch<SetStateAction<any>>;
    selectedProductId: number | null;
    setSelectedProductId: Dispatch<SetStateAction<number | null>>;
    selectedDetailRow: any;
    setSelectedDetailRow: Dispatch<SetStateAction<any>>;
}

const ProcessInfoPageContext = createContext<ProcessInfoPageContextType | null>(null);

export function ProcessInfoPageProvider({
                                            children,
                                        }: {
    children: React.ReactNode;
}) {
    const [selectedRow, setSelectedRow] = useState({});
    const [clientFilters, setClientFilters] = useState({});
    const [facetedValues, setFacetedValues] = useState({});
    const [selectedProductId, setSelectedProductId] = useState<number | null>(null);
    const [selectedDetailRow, setSelectedDetailRow] = useState({});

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
        selectedProductId,
        setSelectedProductId,
        selectedDetailRow,
        setSelectedDetailRow,
    };

    return (
        <ProcessInfoPageContext.Provider value={value}>
            {children}
        </ProcessInfoPageContext.Provider>
    );
}

export function useProcessInfoPage() {
    const context = useContext(ProcessInfoPageContext);
    if (!context) {
        throw new Error(
            "useProcessInfoPage must be used within a ProcessInfoPageProvider"
        );
    }
    return context;
}