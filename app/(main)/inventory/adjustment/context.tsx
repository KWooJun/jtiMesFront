"use client";

import {
  createContext,
  useContext,
  useState,
  Dispatch,
  SetStateAction,
} from "react";

interface AdjustmentPageContextType {
  selectedRow: any;
  setSelectedRow: Dispatch<SetStateAction<any>>;
  selectedMaterial: any;
  setSelectedMaterial: Dispatch<SetStateAction<any>>;
  refreshData: () => void;
  triggerRefresh: number;
  closeModal: (() => void) | null;
  setCloseModal: Dispatch<SetStateAction<(() => void) | null>>;
  clientFilters: any;
  facetedValues: any;
  setFacetedValues: Dispatch<SetStateAction<any>>;
  onSearch: (filterData: any) => void;
}

const AdjustmentPageContext = createContext<AdjustmentPageContextType | null>(
    null,
);

export function AdjustmentPageProvider({
                                         children,
                                       }: {
  children: React.ReactNode;
}) {
  const [selectedRow, setSelectedRow] = useState(null);
  const [selectedMaterial, setSelectedMaterial] = useState(null);
  const [triggerRefresh, setTriggerRefresh] = useState(0);
  const [closeModal, setCloseModal] = useState<(() => void) | null>(null);
  const [clientFilters, setClientFilters] = useState({});
  const [facetedValues, setFacetedValues] = useState({});

  const refreshData = () => {
    setTriggerRefresh(prev => prev + 1);
  };

  const onSearch = (filterData: any) => {
    console.log("필터 변경:", filterData);
    setClientFilters(filterData.client);

    // ⭐️ 필터가 비어있으면(초기화되면) 선택 초기화
    if (!filterData.client || Object.keys(filterData.client).length === 0) {
      setSelectedMaterial(null);
      setSelectedRow(null);
    }
  };

  const value = {
    selectedRow,
    setSelectedRow,
    selectedMaterial,
    setSelectedMaterial,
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
      <AdjustmentPageContext.Provider value={value}>
        {children}
      </AdjustmentPageContext.Provider>
  );
}

export function useAdjustmentPage() {
  const context = useContext(AdjustmentPageContext);
  if (!context) {
    throw new Error(
        "useAdjustmentPage must be used within a AdjustmentPageProvider",
    );
  }
  return context;
}