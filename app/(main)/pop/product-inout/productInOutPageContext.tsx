"use client";

import {
    createContext,
    useContext,
    useState,
    Dispatch,
    SetStateAction,
} from "react";

interface ProductInOutPageContextType {
    clientFilters: any;
    facetedValues: any;
    setFacetedValues: Dispatch<SetStateAction<any>>;
    onSearch: (filterData: any) => void;
    selectedRow: any;
    setSelectedRow: Dispatch<SetStateAction<any>>;
}

const ProductInOutPageContext = createContext<ProductInOutPageContextType | null>(null);

export function ProductInOutPageProvider({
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
        <ProductInOutPageContext.Provider value={value}>
            {children}
        </ProductInOutPageContext.Provider>
    );
}

export function useProductInOutPage() {
    const context = useContext(ProductInOutPageContext);
    if (!context) {
        throw new Error(
            "useProductInOutPage must be used within a ProductInOutPageProvider"
        );
    }
    return context;
}
