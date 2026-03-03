"use client";

import MainTable from "@/components/ui/mainTable";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import { useProductOutPage } from "../productOutPageContext";
import { ProductInOutType } from "../types";
import { useRouter } from "next/navigation";

export default function Table1() {
    const router = useRouter();
    const { data, error, isLoading } = useSWR<ProductInOutType[]>(
        `/api/pop/product-inout/out`,
        fetcher.get,
    );
    const { selectedRow, setSelectedRow, clientFilters, setFacetedValues } =
        useProductOutPage();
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
            accessorKey: "customerName",
            header: "업체명",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.customerName || "-"}</span>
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
            accessorKey: "userName",
            header: "담당자",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.userName || "-"} </span>
            ),
        },
        {
            accessorKey: "deliveryDate",
            header: "출고일",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.deliveryDate || "-"}</span>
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
    ];

    const handleRowClick = (row: ProductInOutType) => {
        setSelectedRow(row);
    };

    const handleRowDoubleClick = (row: ProductInOutType) => {
        if (row.id) {
            router.push(`/pop/product-inout/out/edit/${row.id}`);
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