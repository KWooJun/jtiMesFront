"use client";

import MainTable from "@/components/ui/mainTable";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import { useWorkInventoryPage } from "../workInventoryPageContext";
import { WorkInventoryType } from "../types";
import { useRouter } from "next/navigation";

export default function Table() {
    const router = useRouter();
    const { data, error, isLoading } = useSWR<WorkInventoryType[]>(
        `/api/delivery/work-inventory`,
        fetcher.get,
    );
    const { selectedRow, setSelectedRow, clientFilters, setFacetedValues } =
        useWorkInventoryPage();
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
            accessorKey: "productId",
            header: "제품PK",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.productId || "-"}</span>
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
            filterFn: (row: any, columnId: string, value: any) => {
                const cellValue = row.getValue(columnId);
                if (!cellValue) return false;
                const date = String(cellValue).slice(0, 10);
                const { startDate, endDate } = value;
                if (startDate && date < startDate) return false;
                if (endDate && date > endDate) return false;
                return true;
            },
        },
        {
            accessorKey: "expectedDeliveryDate",
            header: "납품예정일",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.expectedDeliveryDate || "-"} </span>
            ),
        },
        {
            accessorKey: "dday",
            header: "진행일(D)",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.dday || "-"} </span>
            ),
        },
        {
            accessorKey: "userName",
            header: "담당자",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.userName || "-"} </span>
            ),
        },
        {
            accessorKey: "status",
            header: "진행현황",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.status || "-"} </span>
            ),
        }
    ];

    const handleRowClick = (row: WorkInventoryType) => {
        setSelectedRow(row);
    };

    const handleRowDoubleClick = (row: WorkInventoryType) => {
        if (row.id) {
            router.push(`/delivery/work-inventory/edit/${row.id}`);
        }
    };

    return (
        <div className="relative flex-1">
            {isLoading && <Spinner />}
            <MainTable
                columns={columns}
                data={data || []}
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