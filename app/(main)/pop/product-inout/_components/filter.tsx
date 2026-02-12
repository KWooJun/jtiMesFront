"use client";

import { useProductInOutPage } from "../productInOutPageContext";
import {useMemo} from "react";
import MyFilter from "@/components/ui/myFilter";

export default function Filter() {
    const { facetedValues, onSearch } = useProductInOutPage();
    const filterOptions = useMemo(() => {
        return [
            {
                id: "storeDate",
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
                id: "customerName",
                label: "업체명",
                type: "input",
                filterType: "client",
            }
        ];
    }, [facetedValues]);

    return <MyFilter filterOptions={filterOptions} onSearch={onSearch} />;
}
