"use client";

import {
  createContext,
  useContext,
  useState,
  Dispatch,
  SetStateAction,
} from "react";

interface PeriodUsagePageContextType {
  clientFilters: any;
  serverFilters: any;
  facetedValues: any;
  setFacetedValues: Dispatch<SetStateAction<any>>;
  onSearch: (filterData: any) => void;
  selectedRow: any;
  setSelectedRow: Dispatch<SetStateAction<any>>;
}

const PeriodUsagePageContext = createContext<PeriodUsagePageContextType | null>(
  null,
);

export function PeriodUsagePageProvider({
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
    <PeriodUsagePageContext.Provider value={value}>
      {children}
    </PeriodUsagePageContext.Provider>
  );
}

export function usePeriodUsagePage() {
  const context = useContext(PeriodUsagePageContext);
  if (!context) {
    throw new Error(
      "usePeriodUsagePage must be used within a PeriodUsagePageProvider",
    );
  }
  return context;
}
