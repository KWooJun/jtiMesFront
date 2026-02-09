"use client";

import { useAiPredictionPage } from "../aiPredictionPageContext";
import { useMemo } from "react";
import MyFilter from "@/components/ui/myFilter";

export default function Filter() {
  const { facetedValues, onSearch } = useAiPredictionPage();

  const filterOptions = useMemo(() => {
    return [
      {
        id: "startDate",
        label: "시작일",
        type: "date",
        filterType: "server",
      },
      {
        id: "endDate",
        label: "종료일",
        type: "date",
        filterType: "server",
      },
    ];
  }, [facetedValues]);

  return (
    <MyFilter
      filterOptions={filterOptions}
      onSearch={onSearch}
      initialValues={{}}
    />
  );
}
