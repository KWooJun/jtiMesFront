"use client";

import MainTable from "@/components/ui/mainTable";
import { fetcher } from "@/libs/fetcher";
import useSWR from "swr";
import { usePage } from "../context";
import { MaterialType } from "../types";
import { useEffect } from "react";

export default function Table() {
  const { selectedRow, setSelectedRow, triggerRefresh, clientFilters } = usePage();  // ← triggerRefresh 추가

  const { data, isLoading, mutate } = useSWR<MaterialType[]>(  // ← mutate 추가
      "/api/inventory/materials",
      fetcher.get,
  );

  // triggerRefresh가 변경되면 데이터 재조회
  useEffect(() => {
    mutate();  // ← SWR 캐시 갱신
  }, [triggerRefresh, mutate]);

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
          filters={clientFilters}
          columns={columns}
          onRowClick={(row: any) => setSelectedRow(row)}
          selectedRowId={selectedRow?.id}
      />
  );
}