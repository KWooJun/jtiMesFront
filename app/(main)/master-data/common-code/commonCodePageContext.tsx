"use client";

import {
  createContext,
  useContext,
  useState,
  Dispatch,
  SetStateAction,
} from "react";

interface CommonCodePageContextType {
  selectedRow: any;
  setSelectedRow: Dispatch<SetStateAction<any>>;
  selectedTree: any;
  setSelectedTree: Dispatch<SetStateAction<any>>;
  triggerRefresh: number;  // ⭐️ 추가
  refreshData: () => void;  // ⭐️ 추가
  closeModal: (() => void) | null;  // ⭐️ 추가
  setCloseModal: Dispatch<SetStateAction<(() => void) | null>>;  // ⭐️ 추가
}

const CommonCodePageContext = createContext<CommonCodePageContextType | null>(
    null,
);

export function CommonCodePageProvider({
                                         children,
                                       }: {
  children: React.ReactNode;
}) {
  const [selectedRow, setSelectedRow] = useState(null);
  const [selectedTree, setSelectedTree] = useState(null);
  const [triggerRefresh, setTriggerRefresh] = useState(0);  // ⭐️ 추가
  const [closeModal, setCloseModal] = useState<(() => void) | null>(null);  // ⭐️ 추가

  // ⭐️ refreshData 함수
  const refreshData = () => {
    setTriggerRefresh((prev) => prev + 1);
  };

  const value = {
    selectedRow,
    setSelectedRow,
    selectedTree,
    setSelectedTree,
    triggerRefresh,  // ⭐️ 추가
    refreshData,  // ⭐️ 추가
    closeModal,  // ⭐️ 추가
    setCloseModal,  // ⭐️ 추가
  };

  return (
      <CommonCodePageContext.Provider value={value}>
        {children}
      </CommonCodePageContext.Provider>
  );
}

export function useCommonCodePage() {
  const context = useContext(CommonCodePageContext);
  if (!context) {
    throw new Error(
        "useCommonCodePage must be used within a CommonCodePageProvider",
    );
  }
  return context;
}