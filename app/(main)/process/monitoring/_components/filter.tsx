"use client";

import { useMonitoringPage } from "../monitoringPageContext";
import MyFilter from "@/components/ui/myFilter";
import {useMemo} from "react";

export default function Filter() {
    const { facetedValues, onSearch } = useMonitoringPage();
    const filterOptions = useMemo(() => {
        const currentYear = new Date().getFullYear();
        const years = Array.from({ length: 10 }, (_, i) => ({
            label: `${currentYear - i}년`,
            value: String(currentYear - i),
        }));

        return [
            {
                id: "completeDate",
                label: "연도",
                type: "select", // input → select
                filterType: "client",
                options: years,
            }
        ];
    }, [facetedValues]);

    return <MyFilter filterOptions={filterOptions} onSearch={onSearch} />;
}
