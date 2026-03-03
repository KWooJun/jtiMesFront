"use client";

import MainTable from "@/components/ui/mainTable";
import { fetcher } from "@/libs/fetcher";
import useSWR from "swr";
import { useInoutPage } from "../context";
import { MaterialReceiptType } from "../types";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Table() {
  const router = useRouter();
  const { selectedRow, setSelectedRow, triggerRefresh, clientFilters } =
      useInoutPage();

  const { data, error, isLoading, mutate } = useSWR<MaterialReceiptType[]>(
      "/api/inventory/inout",
      fetcher.get,
  );

  useEffect(() => {
    mutate();
  }, [triggerRefresh, mutate]);

  useEffect(() => {
    if (selectedRow && data) {
      const exists = data.some((item) => item.id === selectedRow.id);
      if (!exists) {
        setSelectedRow(null);
      }
    }
  }, [data, selectedRow, setSelectedRow]);

  const columns = [
    { accessorKey: "materialName", header: "자재명" },
    { accessorKey: "materialDivision", header: "자재구분" },
    { accessorKey: "standard", header: "규격" },
    { accessorKey: "realQuantity", header: "실재고" },
    { accessorKey: "unit", header: "단위" },
    {
      accessorKey: "division",
      header: "구분",
      cell: ({ row }: any) => (
          <span
              className={
                row.original.division === 1 ? "text-red-500" : "text-blue-600"
              }
          >
          {row.original.division === 1 ? "입고" : "출고"}
        </span>
      ),
    },
    { accessorKey: "quantity", header: "수량" },
    { accessorKey: "reason", header: "사유" },
    { accessorKey: "manager", header: "담당자" },
    {
      accessorKey: "receiptDate",
      header: "등록일시",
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
    { accessorKey: "remark", header: "비고" },
  ];

  const handleRowDoubleClick = (row: MaterialReceiptType) => {
    if (row.id) {
      router.push(`/inventory/inout/edit/${row.id}`);
    }
  };

  if (error) {
    return (
        <div className="text-red-500">데이터 로드 실패: {error.message}</div>
    );
  }

  if (isLoading) {
    return <div>로딩 중...</div>;
  }

  return (
      <div>
        <h3 className="text-lg font-semibold mb-2">자재 입고/불출 내역</h3>
        <MainTable
            data={data || []}
            filters={clientFilters}
            columns={columns}
            onRowClick={(row: any) => setSelectedRow(row)}
            onRowDoubleClick={handleRowDoubleClick}
            selectedRowId={selectedRow?.id}
            fitDataRows
        />
      </div>
  );
}