"use client";

import { useWorkReportPage } from "../workReportPageContext";
import {useMemo} from "react";
import MyFilter from "@/components/ui/myFilter";

export default function Filter() {
    const { facetedValues, onSearch } = useWorkReportPage();
    const filterOptions = useMemo(() => {
        return [
            {
                id: "workDate",
                label: "작업일시",
                type: "input",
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
            },
            {
                id: "workType",
                label: "작업유형",
                type: "input",
                filterType: "client",
            }
        ];
    }, [facetedValues]);

    return <MyFilter filterOptions={filterOptions} onSearch={onSearch} />;
}
