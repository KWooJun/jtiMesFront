"use client";

import {
    createContext,
    useContext,
    useState,
    Dispatch,
    SetStateAction,
} from "react";

interface ProductInPageContextType {
    clientFilters: any;
    facetedValues: any;
    setFacetedValues: Dispatch<SetStateAction<any>>;
    onSearch: (filterData: any) => void;
    selectedRow: any;
    setSelectedRow: Dispatch<SetStateAction<any>>;
}

const ProductInPageContext = createContext<ProductInPageContextType | null>(null);

export function ProductInPageProvider({
                                           children,
                                       }: {
    children: React.ReactNode;
}) {
    const [selectedRow, setSelectedRow] = useState({});
    const [clientFilters, setClientFilters] = useState({});
    const [facetedValues, setFacetedValues] = useState({});

    const onSearch = (filterData: any) => {
        const clientData = { ...filterData.client };

        // period를 storeDate 범위 필터로 변환
        if (filterData.client?.period) {
            clientData.storeDate = filterData.client.period;
            delete clientData.period;
        }

        setClientFilters(clientData);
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
        <ProductInPageContext.Provider value={value}>
            {children}
        </ProductInPageContext.Provider>
    );
}

export function useProductInPage() {
    const context = useContext(ProductInPageContext);
    if (!context) {
        throw new Error(
            "useProductInPage must be used within a ProductInPageProvider"
        );
    }
    return context;
}
