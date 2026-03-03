"use client";

import MainTable from "@/components/ui/mainTable";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import { useWorkStatusPage } from "../workStatusPageContext";
import { WorkStatusType } from "../types";

export default function Table1() {
    const { data, error, isLoading } = useSWR<WorkStatusType[]>(
        `/api/process/work-status`,
        fetcher.get,
    );
    const { selectedRow, setSelectedRow, setSelectedStoreId, clientFilters, setFacetedValues } =
        useWorkStatusPage();

    const columns = [
        {
            accessorKey: "storeId",
            header: "입고 PK",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.storeId || "-"}</span>
            ),
            meta: { hidden: true }
        },
        {
            accessorKey: "projectId",
            header: "프로젝트 ID",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.projectId || "-"}</span>
            ),
        },
        {
            accessorKey: "productName",
            header: "제품명",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.productName || "-"}</span>
            ),
        },
        {
            accessorKey: "customerName",
            header: "업체명",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.customerName || "-"}</span>
            ),
        },
        {
            accessorKey: "storeDate",
            header: "입고일",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.storeDate || "-"}</span>
            ),
        },
    ];

    const handleRowClick = (row: WorkStatusType) => {
        setSelectedRow(row);
        setSelectedStoreId(row.storeId); // storeId 별도 저장
    };

    return (
        <div className="relative flex-1">
            {isLoading && <Spinner />}
            <MainTable
                columns={columns}
                data={data || []}
                onRowClick={handleRowClick}
                selectedRowId={selectedRow?.storeId}
                filters={clientFilters}
                onFacetedValues={setFacetedValues}
                pageSize={10}
                fitDataRows
            />
        </div>
    );
}