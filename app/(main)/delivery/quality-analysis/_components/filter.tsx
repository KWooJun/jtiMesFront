"use client";

import { useQualityAnalysisPage } from "../qualityAnalysisPageContext";
import {useMemo} from "react";
import MyFilter from "@/components/ui/myFilter";

export default function Filter() {
    const { facetedValues, onSearch } = useQualityAnalysisPage();
    const filterOptions = useMemo(() => {
        return [
            {
                id: "createdAt",
                label: "등록일",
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
