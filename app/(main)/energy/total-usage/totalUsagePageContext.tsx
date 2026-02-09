"use client";

import {
  createContext,
  useContext,
  useState,
  Dispatch,
  SetStateAction,
} from "react";

interface TotalUsagePageContextType {
  clientFilters: any;
  serverFilters: any;
  facetedValues: any;
  setFacetedValues: Dispatch<SetStateAction<any>>;
  onSearch: (filterData: any) => void;
  selectedRow: any;
  setSelectedRow: Dispatch<SetStateAction<any>>;
}

const TotalUsagePageContext = createContext<TotalUsagePageContextType | null>(
  null,
);

export function TotalUsagePageProvider({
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
    <TotalUsagePageContext.Provider value={value}>
      {children}
    </TotalUsagePageContext.Provider>
  );
}

export function useTotalUsagePage() {
  const context = useContext(TotalUsagePageContext);
  if (!context) {
    throw new Error(
      "useTotalUsagePage must be used within a TotalUsagePageProvider",
    );
  }
  return context;
}
