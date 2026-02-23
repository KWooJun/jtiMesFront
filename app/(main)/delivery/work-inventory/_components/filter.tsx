"use client";

import { useWorkInventoryPage } from "../workInventoryPageContext";
import {useMemo} from "react";
import MyFilter from "@/components/ui/myFilter";

export default function Filter() {
    const { facetedValues, onSearch } = useWorkInventoryPage();
    const filterOptions = useMemo(() => {
        return [
            {
                id: "storeDate",       // createdAt → storeDate로 변경
                label: "입고일",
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
