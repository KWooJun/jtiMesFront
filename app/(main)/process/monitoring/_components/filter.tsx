"use client";

import { useMonitoringPage } from "../monitoringPageContext";
import MyFilter from "@/components/ui/myFilter";
import {useMemo} from "react";

export default function Filter() {
    const { facetedValues, onSearch } = useMonitoringPage();
    const filterOptions = useMemo(() => {
        return [
            {
                id: "completeDate",
                label: "연도",
                type: "input",
                filterType: "client",
            }
        ];
    }, [facetedValues]);

    return <MyFilter filterOptions={filterOptions} onSearch={onSearch} />;
}
