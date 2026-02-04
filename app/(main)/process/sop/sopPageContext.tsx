"use client";

import {
    createContext,
    useContext,
    useState,
    Dispatch,
    SetStateAction,
} from "react";

interface SopPageContextType {
    clientFilters: any;
    facetedValues: any;
    setFacetedValues: Dispatch<SetStateAction<any>>;
    onSearch: (filterData: any) => void;
    selectedRow: any;
    setSelectedRow: Dispatch<SetStateAction<any>>;
}

const SopPageContext = createContext<SopPageContextType | null>(null);

export function SopPageProvider({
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
        <SopPageContext.Provider value={value}>
            {children}
        </SopPageContext.Provider>
    );
}

export function useSopPage() {
    const context = useContext(SopPageContext);
    if (!context) {
        throw new Error(
            "useSopPage must be used within a SopPageProvider"
        );
    }
    return context;
}
