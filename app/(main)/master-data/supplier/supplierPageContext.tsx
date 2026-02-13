"use client";

import {
  createContext,
  useContext,
  useState,
  Dispatch,
  SetStateAction,
} from "react";

interface SupplierPageContextType {
  clientFilters: any;
  facetedValues: any;
  setFacetedValues: Dispatch<SetStateAction<any>>;
  onSearch: (filterData: any) => void;
  selectedRow: any;
  setSelectedRow: Dispatch<SetStateAction<any>>;
}

const SupplierPageContext = createContext<SupplierPageContextType | null>(null);

export function SupplierPageProvider({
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
    <SupplierPageContext.Provider value={value}>
      {children}
    </SupplierPageContext.Provider>
  );
}

export function useSupplierPage() {
  const context = useContext(SupplierPageContext);
  if (!context) {
    throw new Error(
      "useSupplierPage must be used within a SupplierPageProvider",
    );
  }
  return context;
}
