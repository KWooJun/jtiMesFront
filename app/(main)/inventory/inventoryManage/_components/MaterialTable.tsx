"use client";

import MainTable from "@/components/ui/mainTable";
import { fetcher } from "@/libs/fetcher";
import useSWR from "swr";
import { useTransactionPage } from "../context";
import { InventoryType } from "../types";
import { useEffect } from "react";

export default function MaterialTable() {
    const { selectedMaterial, setSelectedMaterial, triggerRefresh, clientFilters } = useTransactionPage();

    const { data, isLoading, mutate } = useSWR<InventoryType[]>(
        "/api/inventory/inventoryManage",
        fetcher.get,
    );

    useEffect(() => {
        mutate();
    }, [triggerRefresh, mutate]);

    const columns = [
        { accessorKey: "materialName", header: "자재명" },
        { accessorKey: "materialDivision", header: "자재구분" },
        { accessorKey: "standard", header: "규격" },
        { accessorKey: "realQuantity", header: "실재고" },
        { accessorKey: "unit", header: "단위" },
    ];

    return (
        <div>
            <h3 className="text-lg font-semibold mb-2">자재 목록</h3>
            <MainTable
                data={data || []}
                filters={clientFilters}
                columns={columns}
                onRowClick={(row: any) => setSelectedMaterial(row)}
                selectedRowId={selectedMaterial?.id}
                fitDataRows
            />
        </div>
    );
}