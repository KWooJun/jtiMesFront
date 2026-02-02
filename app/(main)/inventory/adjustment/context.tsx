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

  const refreshData = () => {
    setTriggerRefresh(prev => prev + 1);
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