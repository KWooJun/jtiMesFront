"use client";

import {
  createContext,
  useContext,
  useState,
  Dispatch,
  SetStateAction,
} from "react";

interface EquipmentUsagePageContextType {
  clientFilters: any;
  serverFilters: any;
  facetedValues: any;
  setFacetedValues: Dispatch<SetStateAction<any>>;
  onSearch: (filterData: any) => void;
  selectedRow: any;
  setSelectedRow: Dispatch<SetStateAction<any>>;
}

const EquipmentUsagePageContext =
  createContext<EquipmentUsagePageContextType | null>(null);

export function EquipmentUsagePageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [selectedRow, setSelectedRow] = useState({});
  const [clientFilters, setClientFilters] = useState({});
  const [serverFilters, setServerFilters] = useState({});
  const [facetedValues, setFacetedValues] = useState({});

  const onSearch = (filterData: any) => {
    console.log("필터 변경:", filterData);
    setClientFilters(filterData.client);
    setServerFilters(filterData.server);
  };

  const value = {
    clientFilters,
    serverFilters,
    facetedValues,
    setFacetedValues,
    onSearch,
    selectedRow,
    setSelectedRow,
  };

  return (
    <EquipmentUsagePageContext.Provider value={value}>
      {children}
    </EquipmentUsagePageContext.Provider>
  );
}

export function useEquipmentUsagePage() {
  const context = useContext(EquipmentUsagePageContext);
  if (!context) {
    throw new Error(
      "useEquipmentUsagePage must be used within a EquipmentUsagePageProvider",
    );
  }
  return context;
}
