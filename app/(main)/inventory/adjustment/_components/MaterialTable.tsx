"use client";

import MainTable from "@/components/ui/mainTable";
import { fetcher } from "@/libs/fetcher";
import useSWR from "swr";
import { useAdjustmentPage } from "../context";
import { InventoryType } from "../types";
import { useEffect, useRef } from "react";

export default function MaterialTable() {
    const { selectedMaterial, setSelectedMaterial, triggerRefresh } = useAdjustmentPage();
    const isMounted = useRef(true);

    const { data, isLoading, mutate } = useSWR<InventoryType[]>(
        "/api/inventory/inventoryManage",
        fetcher.get,
    );

    useEffect(() => {
        isMounted.current = true; // 마운트 시 true로 설정
        return () => {
            isMounted.current = false; // 언마운트 시 false로 설정
        };
    }, []);

    useEffect(() => {
        if (isMounted.current) {
            mutate(); // 마운트된 상태일 때만 mutate 호출
        }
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
                columns={columns}
                onRowClick={(row: any) => setSelectedMaterial(row)}
                selectedRowId={selectedMaterial?.id}
            />
        </div>
    );
}