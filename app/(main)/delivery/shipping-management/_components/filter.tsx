"use client";

import { useProductOutPage } from "../productOutPageContext";
import {useMemo} from "react";
import MyFilter from "@/components/ui/myFilter";

export default function Filter() {
    const { facetedValues, onSearch } = useProductOutPage();
    const filterOptions = useMemo(() => {
        return [
            {
                id: "storeDate",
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
                id: "projectId",
                label: "프로젝트 ID",
                type: "input",
                filterType: "client",
            }
        ];
    }, [facetedValues]);

    return <MyFilter filterOptions={filterOptions} onSearch={onSearch} />;
}
