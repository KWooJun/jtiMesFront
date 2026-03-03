"use client";

import MainTable from "@/components/ui/mainTable";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import { useMonitoringPage } from "../monitoringPageContext";
import { MonitoringType } from "@/app/(main)/process/monitoring/types";

export default function Table() {
    const { data, error, isLoading } = useSWR<MonitoringType[]>(
        `/api/process/monitoring/product-list`,
        fetcher.get,
    );
    const { selectedRow, setSelectedRow, clientFilters, setFacetedValues } =
        useMonitoringPage();
    const columns = [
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
            accessorKey: "companyName",
            header: "외주업체명",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.companyName || "-"}</span>
            ),
        },
        {
            accessorKey: "status",
            header: "작업현황",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.status || "-"}</span>
            ),
        },
        {
            accessorKey: "completeDate",
            header: "작업완료일자",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.completeDate || "-"} </span>
            ),
        },
    ];
    return (
        <div className="relative flex-1">
            {isLoading && <Spinner />}
            <MainTable
                columns={columns}
                data={data || []}
                selectedRowId={selectedRow?.id}
                filters={clientFilters}
                onFacetedValues={setFacetedValues}
                pageSize={25}
                fitDataRows
            />
        </div>
    );
}
