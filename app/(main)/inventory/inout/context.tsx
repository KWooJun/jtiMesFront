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

  const refreshData = () => {
    setTriggerRefresh(prev => prev + 1);
  };

  const value = {
    selectedRow,
    setSelectedRow,
    refreshData,
    triggerRefresh,
    closeModal,
    setCloseModal,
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