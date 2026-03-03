"use client";

import MainTable from "@/components/ui/mainTable";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import { useMonitoringPage } from "../monitoringPageContext";
import {MonitoringType} from "@/app/(main)/process/monitoring/types";

export default function Table() {
    const { data, error, isLoading } = useSWR<MonitoringType[]>(
        `/api/process/monitoring/count-status`,
        fetcher.get,
    );
    const { selectedRow, setSelectedRow, clientFilters, setFacetedValues } =
        useMonitoringPage();
    const columns = [
        {
            accessorKey: "completeDate",
            header: "연도",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.completeDate}</span>
            ),
            meta: {
                hidden: true,
            }
        },
        {
            accessorKey: "beforeWork",
            header: "작업전",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.beforeWork}</span>
            ),
        },
        {
            accessorKey: "inProgress",
            header: "작업중",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.inProgress}</span>
            ),
        },
        {
            accessorKey: "paused",
            header: "작업대기",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.paused}</span>
            ),
        },
        {
            accessorKey: "completed",
            header: "작업완료",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.completed}</span>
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
                pageSize={1}
                fitDataRows
            />
        </div>
    );
}
