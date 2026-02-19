"use client";

import MainTable from "@/components/ui/mainTable";
import { fetcher } from "@/libs/fetcher";
import useSWR from "swr";
import { useRepairPlanPage } from "../context";
import { OutsourcingType } from "../types";
import { useEffect } from "react";

export default function OutsourcingTable() {
    const { selectedRow, triggerRefresh } = useRepairPlanPage();

    const { data, isLoading, mutate, error } = useSWR<OutsourcingType[]>(
        selectedRow?.id
            ? `/api/receiving/repair-plan/outsourcing?repairDesignId=${selectedRow.id}`
            : null,
        fetcher.get
    );

    useEffect(() => {
        console.log("외주 데이터:", data);
        console.log("로딩 상태:", isLoading);
        console.log("에러:", error);
        console.log("선택된 행:", selectedRow);
    }, [data, isLoading, error, selectedRow]);

    useEffect(() => {
        if (selectedRow?.id && triggerRefresh > 0) {
            mutate();
        }
    }, [triggerRefresh, selectedRow?.id]);

    const columns = [
        { accessorKey: "companyName", header: "업체명" },
        { accessorKey: "expectedDeliveryDate", header: "납품예정일" },
        { accessorKey: "reason", header: "외주사유" },
        { accessorKey: "storeDate", header: "입고일" },
    ];

    if (!selectedRow) {
        return (
            <div className="flex items-center justify-center h-64 text-gray-500">
                수리설계를 선택하세요
            </div>
        );
    }

    if (isLoading) {
        return (
            <div>
                <h3 className="text-lg font-semibold mb-2">외주 목록</h3>
                <div className="flex items-center justify-center h-64 text-gray-500">
                    로딩 중...
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div>
                <h3 className="text-lg font-semibold mb-2">외주 목록</h3>
                <div className="flex items-center justify-center h-64 text-red-500">
                    에러 발생: {error.message}
                </div>
            </div>
        );
    }

    return (
        <div>
            <h3 className="text-lg font-semibold mb-2">외주 목록 ({data?.length || 0}건)</h3>
            <MainTable
                data={data || []}
                columns={columns}
            />
        </div>
    );
}