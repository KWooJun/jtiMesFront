"use client";

import {
  createContext,
  useContext,
  useState,
  Dispatch,
  SetStateAction,
} from "react";

interface inspectionContextType {
  clientFilters: any;
  facetedValues: any;
  setFacetedValues: Dispatch<SetStateAction<any>>;
  onSearch: (filterData: any) => void;
  selectedRow: any | null;
  setSelectedRow: Dispatch<SetStateAction<any | null>>;
  activeTab: number;
  setActiveTab: Dispatch<SetStateAction<number>>;
}

const InspectionPageContext = createContext<inspectionContextType | null>(null);

export function ContextProvider({ children }: { children: React.ReactNode }) {
  const [selectedRow, setSelectedRow] = useState<any | null>(null);
  const [clientFilters, setClientFilters] = useState({});
  const [facetedValues, setFacetedValues] = useState({});
  const [activeTab, setActiveTab] = useState(0);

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
    activeTab,
    setActiveTab,
  };

  return (
    <InspectionPageContext.Provider value={value}>
      {children}
    </InspectionPageContext.Provider>
  );
}

export function useInspectionPage() {
  const context = useContext(InspectionPageContext);
  if (!context) {
    throw new Error("use must be used within a Provider");
  }
  return context;
}
