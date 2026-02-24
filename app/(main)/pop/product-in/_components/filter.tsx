"use client";

import { useProductInPage } from "../productInPageContext";
import { useMemo } from "react";
import MyFilter from "@/components/ui/myFilter";

export default function Filter() {
    const { facetedValues, onSearch } = useProductInPage();
    const filterOptions = useMemo(() => {
        return [
            {
                id: "storeDate",
                label: "입고일",
                type: "period",
                filterType: "client",
            },
        ];
    }, [facetedValues]);

    return <MyFilter filterOptions={filterOptions} onSearch={onSearch} />;
}