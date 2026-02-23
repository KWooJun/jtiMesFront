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
    const { is_active, ...table1Filters } = filterData.client || {};

    if (is_active !== undefined && is_active !== "") {
      table1Filters.is_active = Number(is_active);
    }

    setClientFilters(table1Filters);

    // ✅ 검색 시 selectedRow 초기화
    setSelectedRow({});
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
