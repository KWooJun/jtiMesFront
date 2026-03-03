"use client";

import MainTable from "@/components/ui/mainTable";
import useSWR from "swr";
import { ProductType } from "../types";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import { useProductPage } from "../productPageContext";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

const includesStringFilter = (
    row: any,
    columnId: string,
    filterValue: string,
) => {
  if (!filterValue) return true;
  const cellValue = row.getValue(columnId);
  if (cellValue == null || cellValue === "") return false;
  return String(cellValue)
      .toLowerCase()
      .includes(String(filterValue).toLowerCase());
};

const exactNumberFilter = (row: any, columnId: string, filterValue: string) => {
  if (!filterValue) return true;
  const cellValue = row.getValue(columnId);
  if (cellValue == null || cellValue === "") return false;
  return String(cellValue) === String(filterValue);
};

export default function Table() {
  const router = useRouter();
  const {
    selectedRow,
    setSelectedRow,
    clientFilters,
    setFacetedValues,
    triggerRefresh,
  } = useProductPage();

  const { data, error, isLoading, mutate } = useSWR<ProductType[]>(
      "/api/master-data/product",
      fetcher.get,
  );

  useEffect(() => {
    if (triggerRefresh > 0) {
      mutate();
    }
  }, [triggerRefresh, mutate]);

  const handleRowClick = (row: ProductType) => {
    setSelectedRow(row);
  };

  const handleRowDoubleClick = (row: ProductType) => {
    if (row.id) {
      router.push(`/master-data/product/edit/${row.id}`);
    }
  };

  const columns = [
    {
      accessorKey: "productName",
      header: "제품명",
      filterFn: includesStringFilter,
      cell: ({ row }: any) => (
          <span className="flex justify-start">{row.original.productName}</span>
      ),
    },
    {
      accessorKey: "customerName",
      header: "업체명",
      filterFn: includesStringFilter,
      cell: ({ row }: any) => (
          <span className="flex justify-start">{row.original.customerName}</span>
      ),
    },
    {
      accessorKey: "departmentName",
      header: "부서명",
      filterFn: includesStringFilter,
    },
    {
      accessorKey: "manufacturingCompany",
      header: "제조사",
      meta: { width: "100px" },
    },
    {
      accessorKey: "manufacturingDate",
      header: "제조연도",
      meta: { width: "70px" },
    },
    {
      accessorKey: "serialNumber",
      header: "일련번호",
      cell: ({ row }: any) => (
          <span className="flex justify-start">{row.original.serialNumber}</span>
      ),
      meta: { width: "120px" },
    },
    {
      accessorKey: "ratedVoltage",
      header: "정격전압",
      cell: ({ row }: any) => (
          <span className="flex justify-end">
          {row.original.ratedVoltage.toLocaleString()} [V]
        </span>
      ),
      meta: { width: "90px" },
    },
    {
      accessorKey: "ratedBattle",
      header: "정격전류",
      cell: ({ row }: any) => (
          <span className="flex justify-end">
          {row.original.ratedBattle.toLocaleString()} [A]
        </span>
      ),
      meta: { width: "90px" },
    },
    {
      accessorKey: "ratedCapacity",
      header: "정격용량",
      filterFn: exactNumberFilter,
      cell: ({ row }: any) => (
          <span className="flex justify-end">
          {row.original.ratedCapacity.toLocaleString()} [kVA]
        </span>
      ),
      meta: { width: "90px" },
    },
    {
      accessorKey: "insulationGrade",
      header: "절연등급",
      meta: { width: "90px" },
    },
  ];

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