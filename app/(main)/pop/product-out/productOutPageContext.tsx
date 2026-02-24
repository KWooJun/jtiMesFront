"use client";

import {
    createContext,
    useContext,
    useState,
    Dispatch,
    SetStateAction,
} from "react";

interface ProductOutPageContextType {
    clientFilters: any;
    facetedValues: any;
    setFacetedValues: Dispatch<SetStateAction<any>>;
    onSearch: (filterData: any) => void;
    selectedRow: any;
    setSelectedRow: Dispatch<SetStateAction<any>>;
}

const ProductOutPageContext = createContext<ProductOutPageContextType | null>(null);

export function ProductOutPageProvider({
                                           children,
                                       }: {
    children: React.ReactNode;
}) {
    const [selectedRow, setSelectedRow] = useState({});
    const [clientFilters, setClientFilters] = useState({});
    const [facetedValues, setFacetedValues] = useState({});

    const onSearch = (filterData: any) => {
        console.log("필터 변경:", filterData);
        const clientData = { ...filterData.client };

        if (clientData.period) {
            clientData.deliveryDate = clientData.period;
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
        <ProductOutPageContext.Provider value={value}>
            {children}
        </ProductOutPageContext.Provider>
    );
}

export function useProductOutPage() {
    const context = useContext(ProductOutPageContext);
    if (!context) {
        throw new Error(
            "useProductOutPage must be used within a ProductOutPageProvider"
        );
    }
    return context;
}
