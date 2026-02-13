"use client";

import {
  createContext,
  useContext,
  useState,
  Dispatch,
  SetStateAction,
} from "react";

interface CustomerPageContextType {
  clientFilters: any;
  clientFilters2: any;
  facetedValues: any;
  setFacetedValues: Dispatch<SetStateAction<any>>;
  onSearch: (filterData: any) => void;
  selectedRow: any;
  setSelectedRow: Dispatch<SetStateAction<any>>;
}

const CustomerPageContext = createContext<CustomerPageContextType | null>(null);

export function CustomerPageProvider({
                                       children,
                                     }: {
  children: React.ReactNode;
}) {
  const [selectedRow, setSelectedRow] = useState({});
  const [clientFilters, setClientFilters] = useState({});
  const [clientFilters2, setClientFilters2] = useState({});
  const [facetedValues, setFacetedValues] = useState({});

  const onSearch = (filterData: any) => {
    const { name, is_active, ...table1Filters } = filterData.client || {};

    if (is_active !== undefined && is_active !== "") {
      table1Filters.is_active = Number(is_active);
    }

    setClientFilters(table1Filters);
    setClientFilters2(name ? { name } : {});
  };

  const value = {
    clientFilters,
    clientFilters2,
    facetedValues,
    setFacetedValues,
    onSearch,
    selectedRow,
    setSelectedRow,
  };

  return (
      <CustomerPageContext.Provider value={value}>
        {children}
      </CustomerPageContext.Provider>
  );
}

export function useCustomerPage() {
  const context = useContext(CustomerPageContext);
  if (!context) {
    throw new Error(
        "useCustomerPage must be used within a CustomerPageProvider"
    );
  }
  return context;
}