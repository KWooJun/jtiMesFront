"use client";

import MainTable from "@/components/ui/mainTable";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import { useProductInOutPage } from "../productInOutPageContext";
import { ProductInOutType } from "../types";

export default function Table1() {
    const { data, error, isLoading } = useSWR<ProductInOutType[]>(
        `/api/pop/product-inout/out`,
        fetcher.get,
    );
    const { selectedRow, setSelectedRow, clientFilters, setFacetedValues } =
        useProductInOutPage();
    const columns = [
        {
            accessorKey: "id",
            header: "PK",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.id}</span>
            ),
            meta: { hidden: true }
        },
        {
            accessorKey: "customerName",
            header: "업체명",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.customerName}</span>
            ),
        },
        {
            accessorKey: "productName",
            header: "제품명",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.productName}</span>
            ),
        },

        {
            accessorKey: "userName",
            header: "담당자",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.userName} </span>
            ),
        },
        {
            accessorKey: "deliveryDate",
            header: "출고일",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.deliveryDate}</span>
            ),
        },
    ];

    const handleRowClick = (row: ProductInOutType) => {
        setSelectedRow(row);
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
            />
        </div>
    );
}
