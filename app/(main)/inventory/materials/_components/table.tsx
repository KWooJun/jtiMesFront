"use client";

import MainTable from "@/components/ui/mainTable";
import { fetcher } from "@/libs/fetcher";
import useSWR from "swr";
import { usePage } from "../context";
import { MaterialType } from "../types";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Table() {
  const router = useRouter();
  const { selectedRow, setSelectedRow, triggerRefresh, clientFilters } =
      usePage();

  const { data, isLoading, mutate } = useSWR<MaterialType[]>(
      "/api/inventory/materials",
      fetcher.get,
  );

  useEffect(() => {
    mutate();
  }, [triggerRefresh, mutate]);

  const columns = [
    {
      accessorKey: "materialName",
      header: "자재명",
      cell: ({ row }: any) => row.original.materialName || "-",
    },
    {
      accessorKey: "materialDivision",
      header: "자재구분",
      cell: ({ row }: any) => row.original.materialDivision || "-",
    },
    {
      accessorKey: "standard",
      header: "규격/사양",
      cell: ({ row }: any) => row.original.standard || "-",
    },
    {
      accessorKey: "unit",
      header: "단위",
      cell: ({ row }: any) => row.original.unit || "-",
    },
    {
      accessorKey: "manufacturingCompany",
      header: "제조/구매 업체명",
      cell: ({ row }: any) => row.original.manufacturingCompany || "-",
    },
    {
      accessorKey: "createdAt",
      header: "등록일",
      cell: ({ row }: any) => row.original.createdAt || "-",
      filterFn: (row, columnId, filterValue) => {
        if (
            filterValue &&
            typeof filterValue === "object" &&
            ("startDate" in filterValue || "endDate" in filterValue)
        ) {
          const cellValue = row.getValue(columnId);
          if (!cellValue) return false;
          const cellDate = new Date(cellValue);
          const { startDate, endDate } = filterValue;
          if (startDate && !endDate) return cellDate >= new Date(startDate);
          if (!startDate && endDate) return cellDate <= new Date(endDate);
          if (startDate && endDate)
            return (
                cellDate >= new Date(startDate) && cellDate <= new Date(endDate)
            );
          return true;
        }
        return row.getValue(columnId)?.toString().includes(filterValue);
      },
    },
  ];

  const handleRowDoubleClick = (row: MaterialType) => {
    if (row.id) {
      router.push(`/inventory/materials/edit/${row.id}`);
    }
  };

  console.log("data", data);
  return (
      <MainTable
          data={data || []}
          filters={clientFilters}
          columns={columns}
          onRowClick={(row: any) => setSelectedRow(row)}
          onRowDoubleClick={handleRowDoubleClick}
          selectedRowId={selectedRow?.id}
          fitDataRows
      />
  );
}