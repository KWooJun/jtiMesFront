"use client";

import {
  createContext,
  useContext,
  useState,
  Dispatch,
  SetStateAction,
} from "react";

interface TransactionPageContextType {
  selectedRow: any;
  setSelectedRow: Dispatch<SetStateAction<any>>;
  selectedMaterial: any;
  setSelectedMaterial: Dispatch<SetStateAction<any>>;
  refreshData: () => void;
  triggerRefresh: number;
  closeModal: (() => void) | null;
  setCloseModal: Dispatch<SetStateAction<(() => void) | null>>;
}

const TransactionPageContext = createContext<TransactionPageContextType | null>(
    null,
);

export function TransactionPageProvider({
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
      <TransactionPageContext.Provider value={value}>
        {children}
      </TransactionPageContext.Provider>
  );
}

export function useTransactionPage() {
  const context = useContext(TransactionPageContext);
  if (!context) {
    throw new Error(
        "useTransactionPage must be used within a TransactionPageProvider",
    );
  }
  return context;
}