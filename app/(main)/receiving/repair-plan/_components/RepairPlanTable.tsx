"use client";

import MainTable from "@/components/ui/mainTable";
import { fetcher } from "@/libs/fetcher";
import useSWR from "swr";
import { useRepairPlanPage } from "../context";
import { RepairPlanListItemType } from "../types";
import { useEffect, useMemo } from "react";
import { Row } from "@tanstack/react-table";

export default function RepairPlanTable() {
    const { selectedRow, setSelectedRow, triggerRefresh, clientFilters } = useRepairPlanPage();

    const { data: rawData, isLoading, mutate } = useSWR<RepairPlanListItemType[]>(
        "/api/receiving/repair-plan",
        fetcher.get
    );

    console.log("rawData:", rawData);

    // ⭐️ 중복 제거
    const data = useMemo(() => {
        if (!rawData) return undefined;

        const uniqueMap = new Map<number, RepairPlanListItemType>();
        rawData.forEach(item => {
            if (!uniqueMap.has(item.id)) {
                uniqueMap.set(item.id, item);
            }
        });

        const uniqueData = Array.from(uniqueMap.values());

        // 중복이 있었다면 콘솔에 경고
        if (rawData.length !== uniqueData.length) {
            console.warn(`⚠️ 중복 데이터 ${rawData.length - uniqueData.length}건 제거됨`);
            console.log("중복된 ID:",
                rawData.filter((item, index, self) =>
                    self.findIndex(t => t.id === item.id) !== index
                ).map(item => item.id)
            );
        }

        return uniqueData;
    }, [rawData]);

    useEffect(() => {
        if (triggerRefresh > 0) {
            mutate();
        }
    }, [triggerRefresh, mutate]);

    useEffect(() => {
        if (selectedRow && data) {
            const exists = data.some(item => item.id === selectedRow.id);
            if (!exists) {
                setSelectedRow(null);
            }
        }
    }, [data, selectedRow, setSelectedRow]);

    // 테이블 표시용 데이터 가공 - null/undefined를 "-"로 변환
    const tableData = useMemo(() => {
        if (!data) return [];

        return data.map(row => ({
            ...row,
            projectId: row.projectId || "-",
            productName: row.productName || "-",
            userName: row.userName || "-",
            problem: row.problem || "-",
            designContent: row.designContent || "-",
            testDueDate: row.testDueDate || "-",
            hasOutsourcing: row.hasOutsourcing === 1 ? "O" : "X",
            storeDate: row.storeDate || "-",
            expectedDeliveryDate: row.expectedDeliveryDate || "-",
        }));
    }, [data]);

    const columns = [
        {
            accessorKey: "projectId",
            header: "프로젝트 ID",
            size: 130,
            minSize: 100,
            maxSize: 250
        },
        {
            accessorKey: "productName",
            header: "제품명",
            size: 100,
            minSize: 100,
            maxSize: 300
        },
        {
            accessorKey: "userName",
            header: "담당자",
            size: 80,
            minSize: 60,
            maxSize: 150
        },
        {
            accessorKey: "problem",
            header: "문제점",
            size: 200,
            minSize: 150,
            maxSize: 400
        },
        {
            accessorKey: "designContent",
            header: "설계내용",
            size: 200,
            minSize: 150,
            maxSize: 400
        },
        {
            accessorKey: "testDueDate",
            header: "테스트예정일",
            size: 100,
            minSize: 100,
            maxSize: 180
        },
        {
            accessorKey: "storeDate",
            header: "입고일",
            size: 100,
            minSize: 100,
            maxSize: 180,
            filterFn: (row: Row<any>, columnId: string, filterValue: any) => {
                if (filterValue && typeof filterValue === "object" && ("startDate" in filterValue || "endDate" in filterValue)) {
                    const cellValue = row.getValue(columnId);
                    // "-" 값은 필터에서 제외
                    if (!cellValue || cellValue === "-") return false;
                    const cellDate = new Date(cellValue as string);
                    const { startDate, endDate } = filterValue;
                    if (startDate && !endDate) return cellDate >= new Date(startDate);
                    if (!startDate && endDate) return cellDate <= new Date(endDate);
                    if (startDate && endDate) return cellDate >= new Date(startDate) && cellDate <= new Date(endDate);
                    return true;
                }
                return row.getValue(columnId)?.toString().includes(filterValue);
            },
        },
        {
            accessorKey: "expectedDeliveryDate",
            header: "납품예정일",
            size: 100,
            minSize: 100,
            maxSize: 180
        },
        {
            accessorKey: "hasOutsourcing",
            header: "외주여부",
            size: 70,
            minSize: 70,
            maxSize: 120
        },
    ];

    return (
        <div className="relative flex-1">
            <h3 className="text-lg font-semibold mb-2">수리설계 목록</h3>
            <MainTable
                data={tableData || []}
                filters={clientFilters}
                columns={columns}
                onRowClick={(row: any) => setSelectedRow(row)}
                selectedRowId={selectedRow?.id}
            />
        </div>
    );
}