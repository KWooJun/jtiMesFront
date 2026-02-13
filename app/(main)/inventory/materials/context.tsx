"use client";

import {
  createContext,
  useContext,
  useState,
  Dispatch,
  SetStateAction,
} from "react";

interface PageContextType {
  selectedRow: any;
  setSelectedRow: Dispatch<SetStateAction<any>>;
  refreshData: () => void;
  triggerRefresh: number;
  closeModal: (() => void) | null;
  setCloseModal: Dispatch<SetStateAction<(() => void) | null>>;
  clientFilters: any;
  facetedValues: any;
  setFacetedValues: Dispatch<SetStateAction<any>>;
  onSearch: (filterData: any) => void;
}

const PageContext = createContext<PageContextType | null>(null);

export function ContextProvider({
                                    children,
                                  }: {
  children: React.ReactNode;
}) {
  const [selectedRow, setSelectedRow] = useState<any>(null);
  const [triggerRefresh, setTriggerRefresh] = useState(0);
  const [closeModal, setCloseModal] = useState<(() => void) | null>(null);
  const [clientFilters, setClientFilters] = useState({});
  const [facetedValues, setFacetedValues] = useState({});

  const refreshData = () => {
    setTriggerRefresh(prev => prev + 1);
  };

  const onSearch = (filterData: any) => {
    console.log("필터 변경:", filterData);
    const clientData = { ...filterData.client };

    if (clientData.period) {
      clientData.createdAt = clientData.period;
      delete clientData.period;
    }

    setClientFilters(clientData);
  };

  const value = {
    selectedRow,
    setSelectedRow,
    refreshData,
    triggerRefresh,
    closeModal,
    setCloseModal,
    clientFilters,
    facetedValues,
    setFacetedValues,
    onSearch,
  };

  return (
      <PageContext.Provider value={value}>
        {children}
      </PageContext.Provider>
  );
}

export function usePage() {
  const context = useContext(PageContext);
  if (!context) {
    throw new Error(
        "usePage must be used within a pageProvider",
    );
  }
  return context;
}