"use client";

import {
  createContext,
  useContext,
  useState,
  Dispatch,
  SetStateAction,
} from "react";

interface ProductPageContextType {
  clientFilters: any;
  facetedValues: any;
  setFacetedValues: Dispatch<SetStateAction<any>>;
  onSearch: (filterData: any) => void;
  selectedRow: any;
  setSelectedRow: Dispatch<SetStateAction<any>>;
  triggerRefresh: number;  // ⭐️ 추가
  refreshData: () => void;  // ⭐️ 추가
  closeModal: (() => void) | null;  // ⭐️ 추가
  setCloseModal: Dispatch<SetStateAction<(() => void) | null>>;  // ⭐️ 추가
}

const ProductPageContext = createContext<ProductPageContextType | null>(null);

export function ProductPageProvider({
                                      children,
                                    }: {
  children: React.ReactNode;
}) {
  const [selectedRow, setSelectedRow] = useState({});
  const [clientFilters, setClientFilters] = useState({});
  const [facetedValues, setFacetedValues] = useState({});
  const [triggerRefresh, setTriggerRefresh] = useState(0);  // ⭐️ 추가
  const [closeModal, setCloseModal] = useState<(() => void) | null>(null);  // ⭐️ 추가

  // ⭐️ refreshData 함수
  const refreshData = () => {
    setTriggerRefresh((prev) => prev + 1);
  };

  const onSearch = (filterData: any) => {
    console.log("필터 변경:", filterData);
    setClientFilters(filterData.client);
  };

  const value = {
    clientFilters,
    facetedValues,
    setFacetedValues,
    onSearch,
    selectedRow,
    setSelectedRow,
    triggerRefresh,  // ⭐️ 추가
    refreshData,  // ⭐️ 추가
    closeModal,  // ⭐️ 추가
    setCloseModal,  // ⭐️ 추가
  };

  return (
      <ProductPageContext.Provider value={value}>
        {children}
      </ProductPageContext.Provider>
  );
}

export function useProductPage() {
  const context = useContext(ProductPageContext);
  if (!context) {
    throw new Error(
        "useProductPage must be used within a ProductPageProvider"
    );
  }
  return context;
}