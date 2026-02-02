"use client";

import MainTable from "@/components/ui/mainTable";
import { fetcher } from "@/libs/fetcher";
import useSWR from "swr";
import { useTransactionPage } from "../context";
import { MaterialTransactionType } from "../types";
import { useEffect } from "react";

export default function TransactionTable() {
    const { selectedRow, setSelectedRow, selectedMaterial, triggerRefresh } = useTransactionPage();

    const { data, isLoading, mutate } = useSWR<MaterialTransactionType[]>(
        selectedMaterial?.id
            ? `/api/inventory/inventoryManage?materialId=${selectedMaterial.id}`
            : null,
        fetcher.get,
    );

    useEffect(() => {
        if (selectedMaterial?.id) {
            mutate();
        }
    }, [triggerRefresh, selectedMaterial, mutate]);

    const columns = [
        { accessorKey: "receiptDate", header: "일시" },
        {
            accessorKey: "division",
            header: "구분",
            cell: ({ row }: any) => (
                <span className={row.original.division === 1 ? "text-blue-600" : "text-red-600"}>
                    {row.original.division === 1 ? "입고" : "출고"}
                </span>
            )
        },
        { accessorKey: "quantity", header: "수량" },
        { accessorKey: "manager", header: "담당자" },
        { accessorKey: "reason", header: "사유" },
        { accessorKey: "remark", header: "비고" },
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
                수불 내역 - {selectedMaterial.materialName}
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