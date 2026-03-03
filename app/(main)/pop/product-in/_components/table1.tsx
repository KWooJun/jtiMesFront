"use client";

import MainTable from "@/components/ui/mainTable";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import { useProductInPage } from "../productInPageContext";
import { ProductInType } from "../types";
import { useRouter } from "next/navigation";

export default function Table1() {
    const router = useRouter();
    const { data, error, isLoading } = useSWR<ProductInType[]>(
        `/api/pop/product-inout/in`,
        fetcher.get,
    );
    const { selectedRow, setSelectedRow, clientFilters, setFacetedValues } =
        useProductInPage();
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
            accessorKey: "userName",
            header: "담당자",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.userName || "-"} </span>
            ),
        },
    ];

    const handleRowClick = (row: ProductInType) => {
        setSelectedRow(row);
    };

    const handleRowDoubleClick = (row: ProductInType) => {
        if (row.id) {
            router.push(`/pop/product-inout/in/edit/${row.id}`);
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