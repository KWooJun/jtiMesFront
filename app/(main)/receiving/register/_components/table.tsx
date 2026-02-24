"use client";

import useSWR from "swr";
import { ReceivingType } from "../types";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import MainTable from "@/components/ui/mainTable";
import { usePage } from "../context";

export default function Table() {
  const { selectedRow, setSelectedRow, clientFilters, triggerRefresh } = usePage();

  const { data, isLoading } = useSWR<ReceivingType[]>(
      ["/api/receiving/register", triggerRefresh], // ← triggerRefresh 추가
      () => fetcher.get("/api/receiving/register"),
  );

  const columns = [
    { accessorKey: "projectId", header: "프로젝트ID" },
    {
      accessorKey: "productName",
      header: "제품명",
      filterFn: (row: any, columnId: string, filterValue: any) => {
        const cellValue = row.getValue(columnId);
        if (!filterValue) return true;
        if (!cellValue) return false;
        return cellValue.toString().toLowerCase().includes(filterValue.toString().toLowerCase());
      },
    },
    {
      accessorKey: "ratedCapacity",
      header: "정격용량",
      filterFn: (row: any, columnId: string, filterValue: any) => {
        const cellValue = row.getValue(columnId);
        if (!filterValue) return true;
        if (!cellValue) return false;
        return cellValue.toString() === filterValue.toString();
      },
      cell: ({ row }: any) => (
          <span className="flex justify-end">
        {row.original.ratedCapacity} [kW]
      </span>
      ),
    },
    {
      accessorKey: "customerName",
      header: "업체명",
      filterFn: (row: any, columnId: string, filterValue: any) => {
        const cellValue = row.getValue(columnId);
        if (!filterValue) return true;
        if (!cellValue) return false;
        return cellValue.toString().toLowerCase().includes(filterValue.toString().toLowerCase());
      },
    },
    {
      accessorKey: "departmentName",
      header: "부서명",
      filterFn: (row: any, columnId: string, filterValue: any) => {
        const cellValue = row.getValue(columnId);

        if (!filterValue) return true;
        if (!cellValue) return false;
        return cellValue.toString().toLowerCase().includes(filterValue.toString().toLowerCase());
      },
    },
    { accessorKey: "userName", header: "담당자" },
    {
      accessorKey: "storeDate",
      header: "입고일",
      filterFn: (row: any, columnId: string, filterValue: any) => {
        if (filterValue && typeof filterValue === "object" && ("startDate" in filterValue || "endDate" in filterValue)) {
          const cellValue = row.getValue(columnId);
          if (!cellValue) return false;

          const cellDate = new Date(cellValue);
          const { startDate, endDate } = filterValue;

          if (startDate && !endDate) {
            return cellDate >= new Date(startDate);
          }
          if (!startDate && endDate) {
            return cellDate <= new Date(endDate);
          }
          if (startDate && endDate) {
            return cellDate >= new Date(startDate) && cellDate <= new Date(endDate);
          }
          return true;
        }
        return true;
      },
    },
    { accessorKey: "storeDivision", header: "입고분류" },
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