"use client";

import MainTable from "@/components/ui/mainTable";
import { fetcher } from "@/libs/fetcher";
import useSWR from "swr";
import { usePage } from "../context";
import { MaterialType } from "../types";

export default function Table() {
  const { selectedRow, setSelectedRow } = usePage();
  const { data, isLoading } = useSWR<MaterialType[]>(
    "/api/inventory/materials",
    fetcher.get,
  );
  const columns = [
    { accessorKey: "materialName", header: "자재명" },
    { accessorKey: "materialDivision", header: "자재구분" },
    { accessorKey: "standard", header: "규격/사양" },
    { accessorKey: "unit", header: "단위" },
    { accessorKey: "manufacturingCompany", header: "제조/구매 업체명" },
    { accessorKey: "createdAt", header: "등록일" },
  ];

  console.log("data", data);
  return (
    <MainTable
      data={data || []}
      columns={columns}
      onRowClick={(row: any) => setSelectedRow(row)}
      selectedRowId={selectedRow?.id}
    />
  );
}
