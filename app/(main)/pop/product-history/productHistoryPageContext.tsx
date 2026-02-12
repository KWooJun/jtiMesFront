"use client";

import {
    createContext,
    useContext,
    useState,
    Dispatch,
    SetStateAction,
} from "react";

interface ProductHistoryPageContextType {
    clientFilters: any;
    facetedValues: any;
    setFacetedValues: Dispatch<SetStateAction<any>>;
    onSearch: (filterData: any) => void;
    selectedRow: any;
    setSelectedRow: Dispatch<SetStateAction<any>>;
}

const ProductHistoryPageContext = createContext<ProductHistoryPageContextType | null>(null);

export function ProductHistoryPageProvider({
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
        <ProductHistoryPageContext.Provider value={value}>
            {children}
        </ProductHistoryPageContext.Provider>
    );
}

export function useProductHistoryPage() {
    const context = useContext(ProductHistoryPageContext);
    if (!context) {
        throw new Error(
            "useProductHistoryPage must be used within a ProductHistoryPageProvider"
        );
    }
    return context;
}
