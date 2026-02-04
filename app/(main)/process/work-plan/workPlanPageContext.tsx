"use client";

import {
    createContext,
    useContext,
    useState,
    Dispatch,
    SetStateAction,
} from "react";

interface WorkPlanPageContextType {
    clientFilters: any;
    facetedValues: any;
    setFacetedValues: Dispatch<SetStateAction<any>>;
    onSearch: (filterData: any) => void;
    selectedRow: any;
    setSelectedRow: Dispatch<SetStateAction<any>>;
}

const WorkPlanPageContext = createContext<WorkPlanPageContextType | null>(null);

export function WorkPlanPageProvider({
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
        <WorkPlanPageContext.Provider value={value}>
            {children}
        </WorkPlanPageContext.Provider>
    );
}

export function useWorkPlanPage() {
    const context = useContext(WorkPlanPageContext);
    if (!context) {
        throw new Error(
            "useWorkPlanPage must be used within a WorkPlanPageProvider"
        );
    }
    return context;
}
