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
  selectedRow: any;
  setSelectedRow: Dispatch<SetStateAction<any>>;
  refreshData: () => void;
  triggerRefresh: number;
  closeModal: (() => void) | null;           // ← 추가
  setCloseModal: Dispatch<SetStateAction<(() => void) | null>>;  // ← 추가
}

const Context = createContext<ContextType | null>(null);

export function ContextProvider({ children }: { children: React.ReactNode }) {
  const [selectedRow, setSelectedRow] = useState(null);
  const [clientFilters, setClientFilters] = useState({});
  const [facetedValues, setFacetedValues] = useState({});
  const [triggerRefresh, setTriggerRefresh] = useState(0);
  const [closeModal, setCloseModal] = useState<(() => void) | null>(null);  // ← 추가

  const onSearch = (filterData: any) => {
    console.log("필터 변경:", filterData);
    setClientFilters(filterData.client);
  };

  const refreshData = () => {
    setTriggerRefresh(prev => prev + 1);
  };

  const value = {
    clientFilters,
    facetedValues,
    setFacetedValues,
    onSearch,
    selectedRow,
    setSelectedRow,
    refreshData,
    triggerRefresh,
    closeModal,        // ← 추가
    setCloseModal,     // ← 추가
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