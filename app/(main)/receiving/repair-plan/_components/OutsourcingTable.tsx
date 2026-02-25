"use client";

import MainTable from "@/components/ui/mainTable";
import { fetcher } from "@/libs/fetcher";
import useSWR from "swr";
import { useRepairPlanPage } from "../context";
import { OutsourcingType } from "../types";
import { useEffect, useMemo } from "react";

export default function OutsourcingTable() {
    const { selectedRow, triggerRefresh } = useRepairPlanPage();

    const { data: rawData, isLoading, mutate, error } = useSWR<OutsourcingType[]>(
        selectedRow?.id
            ? `/api/receiving/repair-plan/outsourcing?repairDesignId=${selectedRow.id}`
            : null,
        fetcher.get
    );

    useEffect(() => {
        if (selectedRow?.id && triggerRefresh > 0) {
            mutate();
        }
    }, [triggerRefresh, selectedRow?.id, mutate]);

    // 테이블 표시용 데이터 가공 - null/undefined를 "-"로 변환
    const tableData = useMemo(() => {
        if (!rawData) return [];

        return rawData.map(row => ({
            ...row,
            companyName: row.companyName || "-",
            expectedDeliveryDate: row.expectedDeliveryDate || "-",
            reason: row.reason || "-",
            storeDate: row.storeDate || "-",
        }));
    }, [rawData]);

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
            <h3 className="text-lg font-semibold mb-2">외주 목록 ({tableData?.length || 0}건)</h3>
            <MainTable
                data={tableData}
                columns={columns}
            />
        </div>
    );
}