"use client";

import MainTable from "@/components/ui/mainTable";
import { fetcher } from "@/libs/fetcher";
import useSWR from "swr";
import { useRepairPlanPage } from "../context";
import { RepairPlanListItemType } from "../types";
import { useEffect, useMemo, useState } from "react";
import { Row } from "@tanstack/react-table";
import MyButton from "@/components/ui/myButton";
import { useRouter } from "next/navigation";

export default function RepairPlanTable() {
    const router = useRouter();
    const { selectedRow, setSelectedRow, triggerRefresh, clientFilters } = useRepairPlanPage();
    const [problemModalOpen, setProblemModalOpen] = useState(false);
    const [selectedProblem, setSelectedProblem] = useState<string>("");

    const { data: rawData, isLoading, mutate } = useSWR<RepairPlanListItemType[]>(
        "/api/receiving/repair-plan",
        fetcher.get
    );

    console.log("rawData:", rawData);

    const data = useMemo(() => {
        if (!rawData) return undefined;

        const uniqueMap = new Map<number, RepairPlanListItemType>();
        rawData.forEach(item => {
            if (!uniqueMap.has(item.id)) {
                uniqueMap.set(item.id, item);
            }
        });

        const uniqueData = Array.from(uniqueMap.values());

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

    const handleProblemDetail = (problem: string) => {
        setSelectedProblem(problem);
        setProblemModalOpen(true);
    };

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

    const handleRowDoubleClick = (row: any) => {
        if (row.id) {
            router.push(`/receiving/repair-plan/edit/${row.id}`);
        }
    };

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
            size: 120,
            minSize: 100,
            maxSize: 150,
            cell: ({ row }: { row: Row<any> }) => {
                const problem = row.getValue("problem") as string;

                return (
                    <div className="flex items-center justify-center">
                        {problem !== "-" ? (
                            <MyButton
                                type="button"
                                variant="secondary"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleProblemDetail(problem);
                                }}
                            >
                                상세보기
                            </MyButton>
                        ) : (
                            <span>-</span>
                        )}
                    </div>
                );
            }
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
                onRowDoubleClick={handleRowDoubleClick}
                selectedRowId={selectedRow?.id}
                fitDataRows
            />

            {problemModalOpen && (
                <div
                    className="fixed inset-0 flex items-center justify-center z-50"
                    style={{ backgroundColor: 'rgba(0, 0, 0, 0.15)' }}
                    onClick={() => setProblemModalOpen(false)}
                >
                    <div
                        className="bg-white rounded-lg shadow-xl p-6 max-w-2xl w-full mx-4 max-h-[80vh] overflow-auto"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-semibold">문제점 상세</h3>
                            <button
                                onClick={() => setProblemModalOpen(false)}
                                className="text-gray-500 hover:text-gray-700 text-2xl leading-none"
                            >
                                ×
                            </button>
                        </div>

                        <div className="border border-gray-300 rounded">
                            <table className="w-full border-collapse">
                                <thead>
                                <tr className="bg-blue-100">
                                    <th className="border border-gray-300 px-4 py-2 text-left">문제점</th>
                                </tr>
                                </thead>
                                <tbody>
                                {selectedProblem.split(", ").map((problem, index) => (
                                    <tr key={index}>
                                        <td className="border border-gray-300 px-4 py-3">
                                            {problem}
                                        </td>
                                    </tr>
                                ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="flex justify-end mt-4">
                            <MyButton
                                type="button"
                                onClick={() => setProblemModalOpen(false)}
                            >
                                닫기
                            </MyButton>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}