"use client";

import { useRepairHistoryPage } from "../repairHistoryPageContext";
import {useMemo} from "react";
import MyFilter from "@/components/ui/myFilter";

export default function Filter() {
    const { facetedValues, onSearch } = useRepairHistoryPage();
    const filterOptions = useMemo(() => {
        return [
            {
                id: "createdAts",
                label: "수리일",
                type: "date",
                filterType: "client",
            },
            {
                id: "productName",
                label: "제품명",
                type: "input",
                filterType: "client",
            },
            {
                id: "projectId",
                label: "프로젝트 ID",
                type: "input",
                filterType: "client",
            }
        ];
    }, [facetedValues]);

    return <MyFilter filterOptions={filterOptions} onSearch={onSearch} />;
}
