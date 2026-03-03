"use client";

import MainTable from "@/components/ui/mainTable";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import { useWorkReportPage } from "../workReportPageContext";
import { WorkReportType } from "../types";
import { useRouter } from "next/navigation";

export default function Table() {
    const router = useRouter();
    const { data, error, isLoading } = useSWR<WorkReportType[]>(
        `/api/process/work-report`,
        fetcher.get,
    );
    const { selectedRow, setSelectedRow, clientFilters, setFacetedValues } =
        useWorkReportPage();
    const columns = [
        {
            accessorKey: "id",
            header: "작업번호",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.id || "-"}</span>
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
            accessorKey: "workType",
            header: "작업유형",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.workType || "-"}</span>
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
            accessorKey: "workContent",
            header: "작업내용",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.workContent || "-"}</span>
            ),
        },
        {
            accessorKey: "state",
            header: "진행현황",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.state || "-"} </span>
            ),
        },
        {
            accessorKey: "workDate",
            header: "작업일",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.workDate || "-"} </span>
            ),
        },
        {
            accessorKey: "startTime",
            header: "시작시간",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.startTime || "-"} </span>
            ),
        },
        {
            accessorKey: "endTime",
            header: "종료시간",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.endTime || "-"} </span>
            ),
        },
        {
            accessorKey: "managerName",
            header: "담당자",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.managerName || "-"} </span>
            ),
        }
    ];

    const handleRowClick = (row: WorkReportType) => {
        setSelectedRow(row);
    };

    const handleRowDoubleClick = (row: WorkReportType) => {
        if (row.id) {
            router.push(`/process/work-report/edit/${row.id}`);
        }
    };

    return (
        <div className="relative flex-1">
            {isLoading && <Spinner />}
            <MainTable
                columns={columns}
                data={data || []}
                pageSize={25}
                onRowClick={handleRowClick}
                onRowDoubleClick={handleRowDoubleClick}
                selectedRowId={selectedRow?.id}
                filters={clientFilters}
                onFacetedValues={setFacetedValues}
                fitDataRows
            />
        </div>
    );
}