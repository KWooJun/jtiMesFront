"use client";

import { useMemo } from "react";
import { useSupplierPage } from "../supplierPageContext";
import MyFilter from "@/components/ui/myFilter";

export default function Filter() {
  const { facetedValues, onSearch } = useSupplierPage();
  const filterOptions = useMemo(() => {
    return [
      {
        id: "supplier_name",
        label: "업체명",
        type: "input",
        filterType: "client",
      },
      {
        id: "representative_name",
        label: "대표자명",
        type: "input",
        filterType: "client",
      },
      {
        id: "name",
        label: "담당자명",
        type: "input",
        filterType: "client",
      },
      {
        id: "is_active",
        label: "사용여부",
        type: "select",
        filterType: "client",
        options: [
          { label: "전체", value: "" },
          { label: "사용", value: "1" },
          { label: "미사용", value: "0" },
        ],
      },
    ];
  }, [facetedValues]);

  return <MyFilter filterOptions={filterOptions} onSearch={onSearch} />;
}