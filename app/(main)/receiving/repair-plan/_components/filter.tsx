"use client";

import { useRepairPlanPage } from "../context";
import { useMemo } from "react";
import MyFilter from "@/components/ui/myFilter";

export default function Filter() {
    const { facetedValues, onSearch } = useRepairPlanPage();
    const filterOptions = useMemo(() => {
        return [
            {
                id: "period",
                label: "입고일",
                type: "period",
                filterType: "client",
            },
            {
                id: "productName",
                label: "제품명",
                type: "input",
                filterType: "client",
            },
            {
                id: "customerName",
                label: "프로젝트 ID",
                type: "input",
                filterType: "client",
            },

            {
                id: "ratedCapacity",
                label: "담당자",
                type: "input",
                filterType: "client",
            },
        ];
    }, [facetedValues]);

    return <MyFilter filterOptions={filterOptions} onSearch={onSearch} />;
}