"use client";

import useSWR from "swr";
import { ReceivingType } from "../types";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import MainTable from "@/components/ui/mainTable";
import { usePage } from "../context";

export default function Table() {
  const { selectedRow, setSelectedRow, clientFilters } = usePage();
  const { data, isLoading } = useSWR<ReceivingType[]>(
      "/api/receiving/register",
      fetcher.get,
  );

  const columns = [
    { accessorKey: "projectId", header: "프로젝트ID" },
    { accessorKey: "productName", header: "제품명" },
    {
      accessorKey: "ratedCapacity",
      header: "정격용량",
      filterFn: "includesString",
      cell: ({ row }: any) => (
          <span className="flex justify-end">
        {row.original.ratedCapacity} [kW]
      </span>
      ),
    },
    { accessorKey: "customerName", header: "거래처명" },
    { accessorKey: "departmentName", header: "부서명" },
    { accessorKey: "userName", header: "담당자" },
    { accessorKey: "storeDate", header: "입고일" },
    { accessorKey: "storeDivision", header: "입고분류" }, // 추가
    { accessorKey: "expectedDeliveryDate", header: "납품예정일" },
    { accessorKey: "lastRepairDate", header: "최근수리일자" },
    { accessorKey: "stockingReason", header: "입고사유" },
    { accessorKey: "remark", header: "비고" },
  ];

  const handleRowClick = (row: ReceivingType) => {
    setSelectedRow(row);
  };

  return (
      <div className="relative flex-1">
        {isLoading && <Spinner />}
        <MainTable
            data={data || []}
            filters={clientFilters}
            pageSize={13}
            columns={columns}
            onRowClick={handleRowClick}
            selectedRowId={selectedRow?.id}
        />
      </div>
  );
}