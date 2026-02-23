"use client";

import {
    createContext,
    useContext,
    useState,
    Dispatch,
    SetStateAction,
} from "react";
import { RepairPlanWithOutsourcingType } from "./types";

interface RepairPlanPageContextType {
    selectedRow: RepairPlanWithOutsourcingType | null;
    setSelectedRow: Dispatch<SetStateAction<RepairPlanWithOutsourcingType | null>>;
    refreshData: () => void;
    triggerRefresh: number;
    closeModal: (() => void) | null;
    setCloseModal: Dispatch<SetStateAction<(() => void) | null>>;
    clientFilters: any;
    facetedValues: any;
    setFacetedValues: Dispatch<SetStateAction<any>>;
    onSearch: (filterData: any) => void;
}

const RepairPlanPageContext = createContext<RepairPlanPageContextType | null>(null);

export function RepairPlanPageProvider({
                                           children,
                                       }: {
    children: React.ReactNode;
}) {
    const [selectedRow, setSelectedRow] = useState<RepairPlanWithOutsourcingType | null>(null);
    const [triggerRefresh, setTriggerRefresh] = useState(0);
    const [closeModal, setCloseModal] = useState<(() => void) | null>(null);
    const [clientFilters, setClientFilters] = useState({});
    const [facetedValues, setFacetedValues] = useState({});

    const refreshData = () => {
        setTriggerRefresh(prev => prev + 1);
    };

    const onSearch = (filterData: any) => {
        console.log("필터 변경:", filterData);
        const clientData = { ...filterData.client };

        if (clientData.period) {
            clientData.storeDate = clientData.period;
            delete clientData.period;
        }

        setClientFilters(clientData);
        setSelectedRow(null);
    };

    const value = {
        selectedRow,
        setSelectedRow,
        refreshData,
        triggerRefresh,
        closeModal,
        setCloseModal,
        clientFilters,
        facetedValues,
        setFacetedValues,
        onSearch,
    };

    return (
        <RepairPlanPageContext.Provider value={value}>
            {children}
        </RepairPlanPageContext.Provider>
    );
}

export function useRepairPlanPage() {
    const context = useContext(RepairPlanPageContext);
    if (!context) {
        throw new Error(
            "useRepairPlanPage must be used within a RepairPlanPageProvider",
        );
    }
    return context;
}