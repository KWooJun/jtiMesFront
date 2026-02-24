"use client";

import { useProductPage } from "../productPageContext";
import { useMemo } from "react";
import MyFilter from "@/components/ui/myFilter";

export default function Filter() {
  const { facetedValues, onSearch } = useProductPage();
  const filterOptions = useMemo(() => {
    return [
      {
        id: "productName",
        label: "제품명",
        type: "input",
        filterType: "client",
      },
      {
        id: "customerName",
        label: "업체명",
        type: "input",
        filterType: "client",
      },
      {
        id: "departmentName",
        label: "부서명",
        type: "input",
        filterType: "client",
      },
      {
        id: "ratedCapacity",
        label: "정격용량",
        type: "input",
        filterType: "client",
      },
    ];
  }, [facetedValues]);

  return <MyFilter filterOptions={filterOptions} onSearch={onSearch} />;
}
