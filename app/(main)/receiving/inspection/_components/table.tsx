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
    { accessorKey: "productName", header: "제품명" },
    { accessorKey: "customerName", header: "거래처명" },
    { accessorKey: "storeDate", header: "입고일" },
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
