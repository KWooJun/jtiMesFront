"use client";

import MainTable from "@/components/ui/mainTable";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import { useTotalUsagePage } from "../totalUsagePageContext";
import { ElectroResType } from "../../types";
import { useMemo } from "react";

export default function Table() {
  const {
    selectedRow,
    setSelectedRow,
    clientFilters,
    serverFilters,
    setFacetedValues,
  } = useTotalUsagePage();

  // serverFilters를 쿼리스트링으로 변환
  const queryString = useMemo(() => {
    const params = new URLSearchParams();

    if (serverFilters.period) {
      if (serverFilters.period.startDate) {
        params.append("startDate", serverFilters.period.startDate);
      }
      if (serverFilters.period.endDate) {
        params.append("endDate", serverFilters.period.endDate);
      }
    }

    if (serverFilters.facilityName) {
      params.append("facilityName", serverFilters.facilityName);
    }

    return params.toString();
  }, [serverFilters]);

  const apiUrl = queryString ? `/api/energy?${queryString}` : `/api/energy`;

  const { data, error, isLoading } = useSWR<ElectroResType[]>(
    apiUrl,
    fetcher.get,
  );

  const columns = [
    {
      accessorKey: "id",
      header: "PK",
      cell: ({ row }: any) => (
        <span className="flex justify-center">{row.original.id}</span>
      ),
      meta: { hidden: true },
    },
    {
      accessorKey: "createdAt",
      header: "날짜",
      cell: ({ row }: any) => (
        <span className="flex justify-center">
          {row.original.createdAt || "-"}
        </span>
      ),
      meta: { width: "120px" },
    },
    {
      accessorKey: "facilityName",
      header: "설비명",
      cell: ({ row }: any) => (
        <span className="flex justify-center">
          {row.original.facilityName || "-"}
        </span>
      ),
      meta: { width: "120px" },
    },
    {
      accessorKey: "powerPredict",
      header: "AI 예측 전력사용량",
      cell: ({ row }: any) => (
        <span className="flex justify-end">
          {row.original.powerPredict?.toLocaleString() || "0"}
        </span>
      ),
      meta: { width: "150px" },
    },
    {
      accessorKey: "powerUsage",
      header: "전력사용량",
      cell: ({ row }: any) => (
        <span className="flex justify-end">
          {row.original.powerUsage?.toLocaleString() || "0"}
        </span>
      ),
      meta: { width: "130px" },
    },
    {
      accessorKey: "diff",
      header: "전일대비(±)",
      cell: ({ row }: any) => {
        const diff = row.original.diff;
        if (diff === null || diff === undefined) return <span>-</span>;
        const isPositive = diff > 0;
        return (
          <span
            className={`flex justify-end font-semibold ${
              isPositive ? "text-red-600" : "text-gray-600"
            }`}
          >
            {isPositive ? "+" : ""}
            {diff.toLocaleString()}
          </span>
        );
      },
      meta: { width: "120px" },
    },
    {
      accessorKey: "remark",
      header: "비고",
      cell: ({ row }: any) => (
        <span className="flex justify-start">{row.original.remark || "-"}</span>
      ),
    },
  ];

  const handleRowClick = (row: ElectroResType) => {
    setSelectedRow(row);
  };

  return (
    <div className="relative flex-1">
      {isLoading && <Spinner />}
      <MainTable
        columns={columns}
        data={data || []}
        onRowClick={handleRowClick}
        selectedRowId={selectedRow?.id}
        filters={clientFilters}
        onFacetedValues={setFacetedValues}
      />
      <div className="text-right text-xs text-gray-500 mt-1">단위 : kWh</div>
    </div>
  );
}
