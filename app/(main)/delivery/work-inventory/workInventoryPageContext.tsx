"use client";

import {
    createContext,
    useContext,
    useState,
    Dispatch,
    SetStateAction,
} from "react";

interface WorkInventoryPageContextType {
    clientFilters: any;
    facetedValues: any;
    setFacetedValues: Dispatch<SetStateAction<any>>;
    onSearch: (filterData: any) => void;
    selectedRow: any;
    setSelectedRow: Dispatch<SetStateAction<any>>;
}

const WorkInventoryPageContext = createContext<WorkInventoryPageContextType | null>(null);

export function WorkInventoryPageProvider({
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
            clientData.storeDate = clientData.period;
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
        <WorkInventoryPageContext.Provider value={value}>
            {children}
        </WorkInventoryPageContext.Provider>
    );
}

export function useWorkInventoryPage() {
    const context = useContext(WorkInventoryPageContext);
    if (!context) {
        throw new Error(
            "useWorkInventoryPage must be used within a WorkInventoryPageProvider"
        );
    }
    return context;
}
