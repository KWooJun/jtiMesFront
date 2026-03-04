"use client";

import { useMemo } from "react";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import MainTable from "@/components/ui/mainTable";

interface ReceivingType {
    id: number;
    productName: string;
    projectId: string;
    productId: number;
    userName: string;
    storeDivision: string;
    ratedCapacity: string;
    customerName: string;
    departmentName: string;
    storeDate: string;
    expectedDeliveryDate: string | null;
    lastRepairDate: string | null;
    stockingReason: string;
    testDate: string | null;
    remark: string;
}

interface DashboardType {
    id: number;
    productName: string;
    projectId: string;
    storeDate: string;
    expectedDeliveryDate: string | null;
}

interface ReceivingTableProps {
    selectedDate: string | null;
    dashboardData: DashboardType[] | undefined;
    onClose: () => void;
}

export default function ReceivingTable({ selectedDate, dashboardData, onClose }: ReceivingTableProps) {
    // ⭐ 선택된 날짜의 입고 + 출고 프로젝트 ID들 모두 추출
    const projectIds = useMemo(() => {
        if (!selectedDate || !dashboardData) return null;

        const projectIdSet = new Set<string>();

        dashboardData.forEach(item => {
            // ⭐ 입고일이 선택된 날짜와 같으면 추가
            if (item.storeDate === selectedDate) {
                projectIdSet.add(item.projectId);
            }
            // ⭐ 출고예정일이 선택된 날짜와 같으면 추가
            if (item.expectedDeliveryDate === selectedDate) {
                projectIdSet.add(item.projectId);
            }
        });

        const ids = Array.from(projectIdSet);
        return ids.length > 0 ? ids.join(',') : null;
    }, [selectedDate, dashboardData]);

    // ⭐ projectIds로 백엔드 조회
    const { data: filteredReceivingData } = useSWR<ReceivingType[]>(
        projectIds ? `/api/receiving/register?projectIds=${projectIds}` : null,
        fetcher.get
    );

    const columns = [
        {
            accessorKey: "projectId",
            header: "프로젝트 ID",
            meta: { width: "120px" },
        },
        {
            accessorKey: "productName",
            header: "제품명",
            meta: { width: "100px" },
        },
        {
            accessorKey: "customerName",
            header: "업체명",
            meta: { width: "70px" },
        },
        {
            accessorKey: "departmentName",
            header: "부서명",
            meta: { width: "70px" },
        },
        {
            accessorKey: "ratedCapacity",
            header: "정격용량",
            meta: { width: "75px" },
        },
        {
            accessorKey: "userName",
            header: "담당자",
            meta: { width: "70px" },
        },
        {
            accessorKey: "storeDivision",
            header: "입고구분",
            meta: { width: "75px" },
        },
        {
            accessorKey: "storeDate",
            header: "입고일",
            meta: { width: "90px" },
        },
        {
            accessorKey: "stockingReason",
            header: "입고사유",
            meta: { width: "120px" },
        },
    ];

    return (
        <div style={{ display: "flex", flexDirection: "column", height: "100%", overflow: "hidden" }}>
            <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "16px 20px",
                borderBottom: "1px solid #e5e7eb",
                flexShrink: 0,
                minHeight: "63px",
            }}>
                <h2 style={{ fontSize: 16, fontWeight: 600, margin: 0 }}>
                    {selectedDate ? `${selectedDate} 입고 정보` : "입고 정보"}
                </h2>
                {selectedDate && (
                    <button
                        onClick={onClose}
                        style={navBtn}
                    >
                        닫기
                    </button>
                )}
            </div>
            {selectedDate ? (
                <div style={{ flex: 1, overflow: "hidden", padding: "0 16px 16px 16px" }}>
                    <div style={{
                        background: "#f9fafb",
                        padding: "8px 12px",
                        borderRadius: 6,
                        marginBottom: 12,
                        fontSize: 13,
                        color: "#6b7280"
                    }}>
                        총 <strong style={{ color: "#111827" }}>{filteredReceivingData?.length || 0}</strong>건
                    </div>
                    <MainTable
                        data={filteredReceivingData || []}
                        columns={columns}
                        pageSize={20}
                    />
                </div>
            ) : (
                <div style={{
                    flex: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#9ca3af",
                    fontSize: 14,
                    padding: "0 40px",
                    textAlign: "center",
                    lineHeight: 1.6,
                }}>
                    입고/출고가 있는 날짜를 클릭하면<br />상세 정보를 확인할 수 있습니다
                </div>
            )}
        </div>
    );
}

const navBtn: React.CSSProperties = {
    background: "#f3f4f6",
    border: "1px solid #e5e7eb",
    color: "#6b7280",
    borderRadius: 6,
    padding: "6px 12px",
    cursor: "pointer",
    fontSize: 12,
    fontWeight: 500,
    lineHeight: 1,
};