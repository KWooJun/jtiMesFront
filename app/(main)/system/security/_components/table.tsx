"use client";

import MainTable from "@/components/ui/mainTable";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import { useSecurityPage } from "../securityPageContext";
import { SecurityType } from "../types";
import { useHeight } from "@/hooks/useHeight";
import { useRouter } from "next/navigation";

export default function Table() {
  const router = useRouter();
  const { floor } = useHeight(210);
  const { data, isLoading } = useSWR<SecurityType[]>(
      `/api/system/security`,
      fetcher.get,
  );
  const { selectedRow, setSelectedRow, clientFilters, setFacetedValues } =
      useSecurityPage();

  const columns = [
    {
      accessorKey: "userEmail",
      header: "사용자 ID",
      cell: ({ row }: any) => (
          <span className="flex justify-center">
          {row.original.userEmail?.split("@")[0] || "-"}
        </span>
      ),
    },
    {
      accessorKey: "userName",
      header: "성명",
      cell: ({ row }: any) => (
          <span className="flex justify-center">{row.original.userName || "-"}</span>
      ),
    },
    {
      accessorKey: "failPossibleCycle",
      header: "로그인 실패 가능 횟수",
      cell: ({ row }: any) => (
          <span className="flex justify-center">
          {row.original.failPossibleCycle || 0}
        </span>
      ),
    },
    {
      accessorKey: "pwChangeCycle",
      header: "비밀번호 변경주기(일)",
      cell: ({ row }: any) => (
          <span className="flex justify-center">
          {row.original.pwChangeCycle || 0}
        </span>
      ),
    },
    {
      accessorKey: "isUsed",
      header: "사용여부",
      cell: ({ row }: any) => (
          <span className="flex justify-center">
          {row.original.isUsed ? "사용" : "미사용"}
        </span>
      ),
    },
  ];

  const handleRowClick = (row: SecurityType) => {
    setSelectedRow(row);
  };

  const handleRowDoubleClick = (row: SecurityType) => {
    if (row.id) {
      router.push(`/system/security/edit/${row.id}`);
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
      </div>
  );
}