"use client";

import MainTable from "@/components/ui/mainTable";
import useSWR from "swr";
import { StoreType } from "../types";
import { fetcher } from "@/libs/fetcher";
import { usePage } from "../context";
import Spinner from "@/components/ui/spinners";

export default function Table() {
  const { selectedRow, setSelectedRow, clientFilters } = usePage();
  const { data, isLoading } = useSWR<StoreType[]>(
      "/api/receiving/inspection",
      fetcher.get,
  );

  const columns = [
    { accessorKey: "projectId", header: "프로젝트 ID" },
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
    { accessorKey: "testDate", header: "검사일" },
  ];

  const handleRowClick = (row: StoreType) => {
    setSelectedRow(row);
  };

  return (
      <div className="relative flex-1">
        {isLoading && <Spinner />}
        <MainTable
            data={data || []}
            filters={clientFilters}
            columns={columns}
            pageSize={10}
            onRowClick={handleRowClick}
            selectedRowId={selectedRow?.id}
        />
      </div>
  );
}