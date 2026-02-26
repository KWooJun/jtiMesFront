"use client";

import {
  createContext,
  useContext,
  useState,
  Dispatch,
  SetStateAction,
} from "react";
import { MaterialTransactionType } from "./types";

interface TransactionPageContextType {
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
  isLatestTransaction: (transaction: MaterialTransactionType, allTransactions: MaterialTransactionType[]) => boolean;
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
  const [clientFilters, setClientFilters] = useState({});
  const [facetedValues, setFacetedValues] = useState({});

  const refreshData = () => {
    setTriggerRefresh(prev => prev + 1);
  };

  const onSearch = (filterData: any) => {
    console.log("필터 변경:", filterData);
    setClientFilters(filterData.client);
    setSelectedMaterial(null);
    setSelectedRow(null);
  };

  // 최신 내역인지 확인하는 함수
  const isLatestTransaction = (
      transaction: MaterialTransactionType,
      allTransactions: MaterialTransactionType[]
  ): boolean => {
    if (!allTransactions || allTransactions.length === 0) return false;
    if (!transaction?.id) return false;

    // receiptDate 기준으로 정렬하여 가장 최신 항목 찾기
    const sortedData = [...allTransactions].sort((a, b) => {
      const dateA = new Date(a.receiptDate || 0).getTime();
      const dateB = new Date(b.receiptDate || 0).getTime();
      return dateB - dateA; // 최신순
    });

    // 가장 최신 항목의 id와 비교
    return sortedData[0]?.id === transaction.id;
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
    isLatestTransaction,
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