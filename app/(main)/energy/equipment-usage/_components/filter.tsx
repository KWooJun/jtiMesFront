"use client";

import { useEquipmentUsagePage } from "../equipmentUsagePageContext";
import { useMemo } from "react";
import MyFilter from "@/components/ui/myFilter";

export default function Filter() {
  const { facetedValues, onSearch } = useEquipmentUsagePage();

  const filterOptions = useMemo(() => {
    return [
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
