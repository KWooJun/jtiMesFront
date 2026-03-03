"use client";

import MainTable from "@/components/ui/mainTable";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import MyModal from "@/components/ui/myModal";
import { useProductHistoryPage } from "../productHistoryPageContext";
import { ProductHistoryType } from "../types";
import { useState } from "react";

export default function Table() {
    const { data, error, isLoading } = useSWR<ProductHistoryType[]>(
        `/api/pop/product-history`,
        fetcher.get,
    );
    const { selectedRow, setSelectedRow, clientFilters, setFacetedValues } =
        useProductHistoryPage();

    const [detailId, setDetailId] = useState<number | null>(null);

    const { data: historyData, isLoading: historyLoading } = useSWR(
        detailId ? `/api/pop/product-history/${detailId}` : null,
        fetcher.get,
    );

    const columns = [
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
            )
        },
        {
            accessorKey: "createdAt",
            header: "최근수리일자",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.createdAt || "-"}</span>
            ),
        }
    ];

    const handleRowClick = (row: ProductHistoryType) => {
        setSelectedRow(row);
        setDetailId(row.id);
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

            <MyModal
                isOpen={!!detailId}
                onClose={() => setDetailId(null)}
                title="제품 이력"
            >
                {historyLoading ? (
                    <div className="flex justify-center p-4">
                        <Spinner />
                    </div>
                ) : (
                    <>
                        <table className="w-full border-collapse border border-gray-300">
                            <thead>
                            <tr className="bg-blue-50">
                                <th className="border border-gray-300 p-2 text-sm font-semibold text-gray-600">업체명</th>
                                <th className="border border-gray-300 p-2 text-sm font-semibold text-gray-600">수리내역</th>
                                <th className="border border-gray-300 p-2 text-sm font-semibold text-gray-600">수리일</th>
                            </tr>
                            </thead>
                            <tbody>
                            {historyData?.map((item: any, index: number) => (
                                <tr key={item.id || index} className="border-b border-gray-300">
                                    <td className="border border-gray-300 p-2 text-sm text-center">{item.customerName || "-"}</td>
                                    <td className="border border-gray-300 p-2 text-sm text-center">{item.repairContent || "-"}</td>
                                    <td className="border border-gray-300 p-2 text-sm text-center">{item.createdAt || "-"}</td>
                                </tr>
                            ))}
                            {(!historyData || historyData.length === 0) && (
                                <tr>
                                    <td colSpan={3} className="border border-gray-300 p-4 text-sm text-center text-gray-400">
                                        수리 이력이 없습니다.
                                    </td>
                                </tr>
                            )}
                            </tbody>
                        </table>
                    </>
                )}
            </MyModal>
        </div>
    );
}