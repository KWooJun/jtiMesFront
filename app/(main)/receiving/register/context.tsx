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
  refreshCharts: () => void; // ⭐️ 차트 새로고침 추가
  triggerRefresh: number;
  chartTriggerRefresh: number; // ⭐️ 차트 전용 트리거 추가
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
  const [chartTriggerRefresh, setChartTriggerRefresh] = useState(0); // ⭐️ 차트 트리거
  const [mutateData, setMutateData] = useState<(() => void) | null>(null);

  const refreshData = () => {
    setTriggerRefresh(prev => prev + 1);
    if (mutateData) {
      mutateData();
    }
  };

  // ⭐️ 차트만 새로고침하는 함수
  const refreshCharts = () => {
    setChartTriggerRefresh(prev => prev + 1);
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
    refreshCharts, // ⭐️ 추가
    triggerRefresh,
    chartTriggerRefresh, // ⭐️ 추가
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