"use client";

import {
  createContext,
  useContext,
  useState,
  Dispatch,
  SetStateAction,
} from "react";

interface LoginHistoryPageContextType {
  selectedYear: number;
  setSelectedYear: Dispatch<SetStateAction<number>>;
  selectedRow: any;
  setSelectedRow: Dispatch<SetStateAction<any>>;
}

const LoginHistoryPageContext =
  createContext<LoginHistoryPageContextType | null>(null);

export function LoginHistoryPageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const currentYear = new Date().getFullYear();
  const [selectedYear, setSelectedYear] = useState(currentYear);
  const [selectedRow, setSelectedRow] = useState<any>(null);

  const value = {
    selectedYear,
    setSelectedYear,
    selectedRow,
    setSelectedRow,
  };

  return (
    <LoginHistoryPageContext.Provider value={value}>
      {children}
    </LoginHistoryPageContext.Provider>
  );
}

export function useLoginHistoryPage() {
  const context = useContext(LoginHistoryPageContext);
  if (!context) {
    throw new Error(
      "useLoginHistoryPage must be used within a LoginHistoryPageProvider",
    );
  }
  return context;
}
