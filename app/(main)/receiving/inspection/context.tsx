"use client";

import {
  createContext,
  useContext,
  useState,
  Dispatch,
  SetStateAction,
} from "react";

interface ContextType {
  clientFilters: any;
  facetedValues: any;
  setFacetedValues: Dispatch<SetStateAction<any>>;
  onSearch: (filterData: any) => void;
  selectedRow: any | null;
  setSelectedRow: Dispatch<SetStateAction<any | null>>;
}

const Context = createContext<ContextType | null>(null);

export function ContextProvider({ children }: { children: React.ReactNode }) {
  const [selectedRow, setSelectedRow] = useState<any | null>(null);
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

  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export function usePage() {
  const context = useContext(Context);
  if (!context) {
    throw new Error("use must be used within a Provider");
  }
  return context;
}
