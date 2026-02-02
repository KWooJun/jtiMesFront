"use client";

import { useMonitoringPage } from "../monitoringPageContext";

export default function Filter() {
    const { facetedValues, onSearch } = useMonitoringPage();
    const filterOptions = [{ id: "completeDate" , header: ''}];
}
