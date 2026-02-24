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
  refreshData: () => void;
  triggerRefresh: number;
  selectedRow: any;
  setSelectedRow: Dispatch<SetStateAction<any>>;
  mutateData: (() => void) | null;
  setMutateData: Dispatch<SetStateAction<(() => void) | null>>;
}

const Context = createContext<ContextType | null>(null);

export function ContextProvider({ children }: { children: React.ReactNode }) {
  const [selectedRow, setSelectedRow] = useState(null);
  const [clientFilters, setClientFilters] = useState({});
  const [facetedValues, setFacetedValues] = useState({});
  const [triggerRefresh, setTriggerRefresh] = useState(0);
  const [mutateData, setMutateData] = useState<(() => void) | null>(null);

  const refreshData = () => {
    setTriggerRefresh(prev => prev + 1);
    if (mutateData) {
      mutateData();
    }
  };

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
    refreshData,
    triggerRefresh,
    setFacetedValues,
    onSearch,
    selectedRow,
    setSelectedRow,
    mutateData,
    setMutateData,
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