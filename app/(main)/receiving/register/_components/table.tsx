"use client";

import useSWR from "swr";
import { ReceivingType } from "../types";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import MainTable from "@/components/ui/mainTable";
import { usePage } from "../context";
import { useMemo } from "react";
import { useRouter } from "next/navigation";

export default function Table() {
  const router = useRouter();
  const { selectedRow, setSelectedRow, clientFilters, triggerRefresh } = usePage();

  const { data: rawData, isLoading } = useSWR<ReceivingType[]>(
      ["/api/receiving/register", triggerRefresh],
      () => fetcher.get("/api/receiving/register"),
  );

  const tableData = useMemo(() => {
    if (!rawData) return [];

    return rawData.map(row => ({
      ...row,
      projectId: row.projectId || "-",
      productName: row.productName || "-",
      ratedCapacity: row.ratedCapacity || "-",
      customerName: row.customerName || "-",
      departmentName: row.departmentName || "-",
      userName: row.userName || "-",
      storeDate: row.storeDate || "-",
      storeDivision: row.storeDivision || "-",
      expectedDeliveryDate: row.expectedDeliveryDate || "-",
      lastRepairDate: row.lastRepairDate || "-",
      stockingReason: row.stockingReason || "-",
      remark: row.remark || "-",
    }));
  }, [rawData]);

  const columns = [
    { accessorKey: "projectId", header: "프로젝트ID" },
    {
      accessorKey: "productName",
      header: "제품명",
      filterFn: (row: any, columnId: string, filterValue: any) => {
        const cellValue = row.getValue(columnId);
        if (!filterValue) return true;
        if (!cellValue || cellValue === "-") return false;
        return cellValue.toString().toLowerCase().includes(filterValue.toString().toLowerCase());
      },
    },
    {
      accessorKey: "ratedCapacity",
      header: "정격용량",
      filterFn: (row: any, columnId: string, filterValue: any) => {
        const cellValue = row.getValue(columnId);
        if (!filterValue) return true;
        if (!cellValue || cellValue === "-") return false;
        return cellValue.toString() === filterValue.toString();
      },
      cell: ({ row }: any) => {
        const capacity = row.original.ratedCapacity;
        if (!capacity || capacity === "-") {
          return <span className="flex justify-end">-</span>;
        }
        return (
            <span className="flex justify-end">
            {capacity} [kW]
          </span>
        );
      },
    },
    {
      accessorKey: "customerName",
      header: "업체명",
      filterFn: (row: any, columnId: string, filterValue: any) => {
        const cellValue = row.getValue(columnId);
        if (!filterValue) return true;
        if (!cellValue || cellValue === "-") return false;
        return cellValue.toString().toLowerCase().includes(filterValue.toString().toLowerCase());
      },
    },
    {
      accessorKey: "departmentName",
      header: "부서명",
      filterFn: (row: any, columnId: string, filterValue: any) => {
        const cellValue = row.getValue(columnId);
        if (!filterValue) return true;
        if (!cellValue || cellValue === "-") return false;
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
          if (!cellValue || cellValue === "-") return false;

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

  const handleRowDoubleClick = (row: ReceivingType) => {
    if (row.id) {
      router.push(`/receiving/register/edit/${row.id}`);
    }
  };

  return (
      <div className="relative flex-1">
        {isLoading && <Spinner />}
        <MainTable
            data={tableData}
            filters={clientFilters}
            pageSize={13}
            columns={columns}
            onRowClick={handleRowClick}
            onRowDoubleClick={handleRowDoubleClick}
            selectedRowId={selectedRow?.id}
            fitDataRows
        />
      </div>
  );
}