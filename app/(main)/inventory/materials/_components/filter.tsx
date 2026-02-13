"use client";

import { usePage } from "../context";
import { useMemo } from "react";
import MyFilter from "@/components/ui/myFilter";

export default function Filter() {
    const { facetedValues, onSearch } = usePage();
    const filterOptions = useMemo(() => {
        return [
            {
                id: "period",
                label: "등록일",
                type: "period",
                filterType: "client",
            },
            {
                id: "materialName",
                label: "자재명",
                type: "input",
                filterType: "client",
            },
            {
                id: "materialDivision",
                label: "자재구분",
                type: "input",
                filterType: "client",
            },
        ];
    }, [facetedValues]);

    return <MyFilter filterOptions={filterOptions} onSearch={onSearch} />;
}