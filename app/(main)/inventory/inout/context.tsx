"use client";

import {
  createContext,
  useContext,
  useState,
  Dispatch,
  SetStateAction,
} from "react";

interface InoutPageContextType {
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

const InoutPageContext = createContext<InoutPageContextType | null>(null);

export function InoutPageProvider({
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

    // period를 receiptDate 범위 필터로 변환
    if (clientData.period) {
      clientData.receiptDate = clientData.period;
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
      <InoutPageContext.Provider value={value}>
        {children}
      </InoutPageContext.Provider>
  );
}

export function useInoutPage() {
  const context = useContext(InoutPageContext);
  if (!context) {
    throw new Error(
        "useInoutPage must be used within a InoutPageProvider",
    );
  }
  return context;
}