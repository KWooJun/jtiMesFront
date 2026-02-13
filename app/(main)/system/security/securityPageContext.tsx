"use client";

import {
  createContext,
  useContext,
  useState,
  Dispatch,
  SetStateAction,
} from "react";

interface SecurityPageContextType {
  clientFilters: any;
  facetedValues: any;
  setFacetedValues: Dispatch<SetStateAction<any>>;
  onSearch: (filterData: any) => void;
  selectedRow: any;
  setSelectedRow: Dispatch<SetStateAction<any>>;
}

const SecurityPageContext = createContext<SecurityPageContextType | null>(null);

export function SecurityPageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [selectedRow, setSelectedRow] = useState<any>(null);
  const [clientFilters, setClientFilters] = useState({});
  const [facetedValues, setFacetedValues] = useState({});

  const onSearch = (filterData: any) => {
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
    <SecurityPageContext.Provider value={value}>
      {children}
    </SecurityPageContext.Provider>
  );
}

export function useSecurityPage() {
  const context = useContext(SecurityPageContext);
  if (!context) {
    throw new Error(
      "useSecurityPage must be used within a SecurityPageProvider",
    );
  }
  return context;
}
