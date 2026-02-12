"use client";

import { useProductHistoryPage } from "../productHistoryPageContext";
import {useMemo} from "react";
import MyFilter from "@/components/ui/myFilter";

export default function Filter() {
    const { facetedValues, onSearch } = useProductHistoryPage();
    const filterOptions = useMemo(() => {
        return [
            {
                id: "productName",
                label: "제품명",
                type: "input",
                filterType: "client",
            },
        ];
    }, [facetedValues]);

    return <MyFilter filterOptions={filterOptions} onSearch={onSearch} />;
}
