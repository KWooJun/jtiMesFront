"use client";

import { useProductOutPage } from "../productOutPageContext";
import {useMemo} from "react";
import MyFilter from "@/components/ui/myFilter";

export default function Filter() {
    const { facetedValues, onSearch } = useProductOutPage();
    const filterOptions = useMemo(() => {
        return [
            {
                id: "deliveryDate",
                label: "출고일",
                type: "period",
                filterType: "client",
            },
        ];
    }, [facetedValues]);

    return <MyFilter filterOptions={filterOptions} onSearch={onSearch} />;
}
