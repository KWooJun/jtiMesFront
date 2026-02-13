"use client";

import { useProcessInfoPage } from "../processInfoPageContext";
import Table from "./table";
import DetailView from "./detailView";

export default function PageContent() {
    const { selectedProductId } = useProcessInfoPage();

    if (selectedProductId) {
        return <DetailView />;
    }

    return <Table />;
}