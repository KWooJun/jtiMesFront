"use client";

import MainTable from "@/components/ui/mainTable";
import Spinner from "@/components/ui/spinners";
import { fetcher } from "@/libs/fetcher";
import useSWR from "swr";
import { useCommonCodePage } from "../commonCodePageContext";
import { useEffect } from "react";
import { TreeDetailType } from "../types";
import { useHeight } from "@/hooks/useHeight";

export default function Table() {
  const { selectedTree, selectedRow, setSelectedRow, triggerRefresh } =
    useCommonCodePage(); // ⭐️ triggerRefresh 추가

  const { data, isLoading, mutate } = useSWR<TreeDetailType[]>(
    selectedTree
      ? `/api/master-data/common-code?categoryId=${selectedTree.masterId}`
      : null,
    fetcher.get,
  );

  useEffect(() => {
    if (triggerRefresh > 0) {
      mutate();
    }
  }, [triggerRefresh, mutate]);

  const { floor } = useHeight(110);

  const columns = [
    { accessorKey: "commonGroup", header: "그룹" },
    { accessorKey: "code", header: "코드" },
    { accessorKey: "codeName", header: "코드명" },
    {
      accessorKey: "remark",
      header: "비고",
      cell: ({ getValue }: { getValue: () => string }) => getValue() || "-",
    },
    {
      accessorKey: "isActive",
      header: "사용여부",
      cell: ({ getValue }: { getValue: () => number }) =>
        getValue() === 1 ? "사용" : "미사용",
    },
  ];

  const handleRowClick = (row: TreeDetailType) => {
    setSelectedRow(row);
  };

  return (
    <div className="relative flex-1">
      {isLoading && <Spinner />}
      <MainTable
        data={data || []}
        onRowClick={handleRowClick}
        selectedRowId={selectedRow?.id}
        columns={columns}
        pageSize={floor}
        fitDataRows
      />
    </div>
  );
}
