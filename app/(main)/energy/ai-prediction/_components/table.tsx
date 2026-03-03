"use client";

import MainTable from "@/components/ui/mainTable";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import { useAiPredictionPage } from "../aiPredictionPageContext";
import { ElectroResType } from "../../types";
import { useMemo } from "react";
import { useHeight } from "@/hooks/useHeight";
import { useRouter } from "next/navigation";

export default function Table() {
  const router = useRouter();
  const { floor } = useHeight(210);
  const {
    selectedRow,
    setSelectedRow,
    clientFilters,
    serverFilters,
    setFacetedValues,
  } = useAiPredictionPage();

  const queryString = useMemo(() => {
    const params = new URLSearchParams();

    if (serverFilters.startDate && serverFilters.startDate.trim() !== "") {
      params.append("startDate", serverFilters.startDate);
    }

    if (serverFilters.endDate && serverFilters.endDate.trim() !== "") {
      params.append("endDate", serverFilters.endDate);
    }

    if (
        serverFilters.facilityName &&
        serverFilters.facilityName.trim() !== ""
    ) {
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
      meta: { width: "150px" },
    },
    {
      accessorKey: "processName",
      header: "공정명",
      cell: ({ row }: any) => (
          <span className="flex justify-center">
          {row.original.processName || "-"}
        </span>
      ),
      meta: { width: "120px" },
    },
    {
      accessorKey: "powerPredict",
      header: "AI 예측 전력사용량",
      cell: ({ row }: any) => (
          <span className="flex justify-end">
          {row.original.powerPredict?.toLocaleString() || "-"}
        </span>
      ),
      meta: { width: "120px" },
    },
    {
      accessorKey: "powerUsage",
      header: "실제 전력사용량",
      cell: ({ row }: any) => (
          <span className="flex justify-end">
          {row.original.powerUsage?.toLocaleString() || "-"}
        </span>
      ),
      meta: { width: "120px" },
    },
    {
      accessorKey: "diff",
      header: "전일대비(±)",
      cell: ({ row }: any) => {
        const diff = row.original.diff;
        if (diff === null || diff === undefined || isNaN(diff)) {
          return <span className="flex justify-end">-</span>;
        }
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
      accessorKey: "r2value",
      header: "R²",
      cell: ({ row }: any) => (
          <span className="flex justify-end">
          {row.original.r2value?.toLocaleString() || "0"}
        </span>
      ),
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

  const handleRowDoubleClick = (row: ElectroResType) => {
    if (row.id) {
      router.push(`/energy/ai-prediction/edit/${row.id}`);
    }
  };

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
            pageSize={floor}
            fitDataRows
        />
        <div className="absolute right-2 text-xs mt-1">단위 : kWh</div>
      </div>
  );
}