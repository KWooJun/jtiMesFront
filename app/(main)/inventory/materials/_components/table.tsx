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
    {
      accessorKey: "createdAt", // 또는 실제 날짜 컬럼명
      header: "등록일",
      filterFn: (row, columnId, filterValue) => {
        // filterValue가 period 객체인 경우 처리
        if (filterValue && typeof filterValue === "object" && ("startDate" in filterValue || "endDate" in filterValue)) {
          const cellValue = row.getValue(columnId);
          if (!cellValue) return false;

          const cellDate = new Date(cellValue);
          const { startDate, endDate } = filterValue;

          // 시작일만 있으면: 그날부터 쭉
          if (startDate && !endDate) {
            return cellDate >= new Date(startDate);
          }
          // 종료일만 있으면: 그날 이전 쭉
          if (!startDate && endDate) {
            return cellDate <= new Date(endDate);
          }
          // 둘 다 있으면: 범위
          if (startDate && endDate) {
            return cellDate >= new Date(startDate) && cellDate <= new Date(endDate);
          }
          return true;
        }
        // 일반 문자열 필터
        return row.getValue(columnId)?.toString().includes(filterValue);
      },
    },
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