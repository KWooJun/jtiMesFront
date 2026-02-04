"use client";

import { useSopPage } from "../sopPageContext";
import {useMemo} from "react";
import MyFilter from "@/components/ui/myFilter";

export default function Filter() {
    const { facetedValues, onSearch } = useSopPage();
    const filterOptions = useMemo(() => {
        return [
            {
                id: "workName",
                label: "SOP명",
                type: "input",
                filterType: "client",
            }
        ];
    }, [facetedValues]);

    return <MyFilter filterOptions={filterOptions} onSearch={onSearch} />;
}
