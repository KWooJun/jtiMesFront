"use client";

import MainTable from "@/components/ui/mainTable";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import { useRepairHistoryPage } from "../repairHistoryPageContext";
import { RepairHistoryType } from "../types";

export default function Table1() {
    const { data, error, isLoading } = useSWR<RepairHistoryType[]>(
        `/api/delivery/repair-history`,
        fetcher.get,
    );
    const { selectedRow, setSelectedRow, setSelectedStoreId, clientFilters, setFacetedValues } =
        useRepairHistoryPage();

    const columns = [
        {
            accessorKey: "productId",
            header: "PK",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.productId || "-"}</span>
            ),
            meta: { hidden: true }
        },
        {
            accessorKey: "productName",
            header: "제품명",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.productName || "-"}</span>
            ),
        },
        {
            accessorKey: "projectId",
            header: "프로젝트 ID",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.projectId || "-"}</span>
            ),
        },
        {
            accessorKey: "customerName",
            header: "업체명",
            cell: ({row}: any) => (
                <span className="flex justify-center">{row.original.customerName || "-"}</span>
            ),
        },
        {
            accessorKey: "createdAts",
            header: "최근수리일",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.createdAts || "-"}</span>
            ),
        }
    ];

    const handleRowClick = (row: RepairHistoryType) => {
        console.log("Table1 클릭:", row.productId);
        setSelectedRow(row);
        setSelectedStoreId(row.productId);  // id → productId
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
                pageSize={30}
                fitDataRows
            />
        </div>
    );
}