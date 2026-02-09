"use client";

import {
  createContext,
  useContext,
  useState,
  Dispatch,
  SetStateAction,
} from "react";

interface AiPredictionPageContextType {
  clientFilters: any;
  serverFilters: any;
  facetedValues: any;
  setFacetedValues: Dispatch<SetStateAction<any>>;
  onSearch: (filterData: any) => void;
  selectedRow: any;
  setSelectedRow: Dispatch<SetStateAction<any>>;
}

const AiPredictionPageContext =
  createContext<AiPredictionPageContextType | null>(null);

export function AiPredictionPageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [selectedRow, setSelectedRow] = useState({});
  const [clientFilters, setClientFilters] = useState({});
  const [serverFilters, setServerFilters] = useState({});
  const [facetedValues, setFacetedValues] = useState({});

  const onSearch = (filterData: any) => {
    console.log("필터 변경:", filterData);
    setClientFilters(filterData.client);
    setServerFilters(filterData.server);
  };

  const value = {
    clientFilters,
    serverFilters,
    facetedValues,
    setFacetedValues,
    onSearch,
    selectedRow,
    setSelectedRow,
  };

  return (
    <AiPredictionPageContext.Provider value={value}>
      {children}
    </AiPredictionPageContext.Provider>
  );
}

export function useAiPredictionPage() {
  const context = useContext(AiPredictionPageContext);
  if (!context) {
    throw new Error(
      "useAiPredictionPage must be used within a AiPredictionPageProvider",
    );
  }
  return context;
}
