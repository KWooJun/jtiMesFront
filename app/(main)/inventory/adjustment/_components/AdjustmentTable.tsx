"use client";

import MainTable from "@/components/ui/mainTable";
import { fetcher } from "@/libs/fetcher";
import useSWR from "swr";
import { useAdjustmentPage } from "../context";
import { MaterialAdjustmentType } from "../types";
import { useEffect } from "react";

export default function AdjustmentTable() {
    const { selectedRow, setSelectedRow, selectedMaterial, triggerRefresh } = useAdjustmentPage();

    const { data, isLoading, mutate } = useSWR<MaterialAdjustmentType[]>(
        selectedMaterial?.id
            ? `/api/inventory/adjustments?materialId=${selectedMaterial.id}`
            : null,
        fetcher.get,
    );

    useEffect(() => {
        if (selectedMaterial?.id) {
            mutate();
        }
    }, [triggerRefresh, selectedMaterial, mutate]);

    const columns = [
        { accessorKey: "receiptDate", header: "조정일시" },
        { accessorKey: "existingQuantity", header: "기존수량" },
        { accessorKey: "quantity", header: "조정수량" },
        { accessorKey: "manager", header: "담당자" },
        { accessorKey: "reason", header: "사유" },
    ];

    if (!selectedMaterial) {
        return (
            <div className="flex items-center justify-center h-64 text-gray-500">
                자재를 선택하세요
            </div>
        );
    }

    return (
        <div>
            <h3 className="text-lg font-semibold mb-2">
                실사재고 조정 이력 - {selectedMaterial.materialName}
            </h3>
            <MainTable
                data={data || []}
                columns={columns}
                onRowClick={(row: any) => setSelectedRow(row)}
                selectedRowId={selectedRow?.id}
            />
        </div>
    );
}