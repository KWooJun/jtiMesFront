"use client";

import MainTable from "@/components/ui/mainTable";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import { useWorkStatusPage } from "../workStatusPageContext";
import { WorkStatusType } from "../types";
import { useRouter } from "next/navigation";

export default function Table2() {
    const router = useRouter();
    const { selectedStoreId, selectedDetailRow, setSelectedDetailRow, clientFilters, setFacetedValues } =
        useWorkStatusPage();

    const { data, error, isLoading } = useSWR<WorkStatusType[]>(
        selectedStoreId ? `/api/process/work-status/${selectedStoreId}` : null,
        fetcher.get,
    );

    const columns = [
        {
            accessorKey: "id",
            header: "PK",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.id || "-"}</span>
            ),
            meta: { hidden: true }
        },
        {
            accessorKey: "storeId",
            header: "입고 PK",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.storeId || "-"}</span>
            ),
            meta: { hidden: true }
        },
        {
            accessorKey: "process",
            header: "공정",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.process || "-"}</span>
            ),
        },
        {
            accessorKey: "status",
            header: "진행현황",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.status || "-"}</span>
            ),
        },
        {
            accessorKey: "managerName",
            header: "담당자",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.managerName || "-"}</span>
            ),
        },
        {
            accessorKey: "workDate",
            header: "작업일자",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.workDate || "-"}</span>
            ),
        },
        {
            accessorKey: "remark",
            header: "비고",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.remark || "-"}</span>
            ),
        }
    ];

    const handleRowClick = (row: WorkStatusType) => {
        setSelectedDetailRow(row);
    };

    const handleRowDoubleClick = (row: WorkStatusType) => {
        if (row.id) {
            router.push(`/process/work-status/edit/${row.id}`);
        }
    };

    if (!selectedStoreId) {
        return (
            <div className="relative flex-1 flex items-center justify-center">
                <p className="text-gray-500">위 테이블에서 항목을 선택해주세요.</p>
            </div>
        );
    }

    return (
        <div className="relative flex-1">
            {isLoading && <Spinner />}
            <MainTable
                columns={columns}
                data={data || []}
                onRowClick={handleRowClick}
                onRowDoubleClick={handleRowDoubleClick}
                selectedRowId={selectedDetailRow?.id}
                filters={clientFilters}
                onFacetedValues={setFacetedValues}
                pageSize={15}
                fitDataRows
            />
        </div>
    );
}