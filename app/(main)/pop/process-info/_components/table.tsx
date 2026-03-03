"use client";

import MainTable from "@/components/ui/mainTable";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import { useProcessInfoPage } from "../processInfoPageContext";
import { ProcessInfoType } from "../types";

export default function Table() {
    const { data, error, isLoading } = useSWR<ProcessInfoType[]>(
        `/api/pop/process-info`,
        fetcher.get,
    );
    const { selectedRow, setSelectedRow, setSelectedProductId, clientFilters, setFacetedValues } =
        useProcessInfoPage();

    const columns = [
        {
            accessorKey: "storeDate",
            header: "입고일",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.storeDate || "-"}</span>
            )
        },
        {
            accessorKey: "customerName",
            header: "업체명",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.customerName || "-"}</span>
            )
        },
        {
            accessorKey: "productName",
            header: "제품명",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.productName || "-"}</span>
            ),
        },
        {
            accessorKey: "status",
            header: "현재공정상태",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.status || "-"}</span>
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

    const handleRowClick = (row: ProcessInfoType) => {
        setSelectedRow(row);
        setSelectedProductId(row.productId || null);
    };

    return (
        <div className="relative flex-1">
            {isLoading && <Spinner />}
            <MainTable
                columns={columns}
                data={data || []}
                onRowClick={handleRowClick}
                selectedRowId={selectedRow?.id}
                filters={clientFilters}
                onFacetedValues={setFacetedValues}
                fitDataRows
            />
        </div>
    );
}