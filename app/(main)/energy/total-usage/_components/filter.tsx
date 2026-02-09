"use client";

import { useTotalUsagePage } from "../totalUsagePageContext";
import { useMemo } from "react";
import MyFilter from "@/components/ui/myFilter";

export default function Filter() {
  const { facetedValues, onSearch } = useTotalUsagePage();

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
      {
        id: "facilityName",
        label: "설비명",
        type: "input",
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
