"use client";

import MainTable from "@/components/ui/mainTable";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import { useLoginHistoryPage } from "../loginHistoryPageContext";
import { LoginHistoryType } from "../types";
import { useHeight } from "@/hooks/useHeight";

export default function Table() {
  const { floor } = useHeight(210);
  const { selectedYear, selectedRow, setSelectedRow } = useLoginHistoryPage();

  const { data, isLoading } = useSWR<LoginHistoryType[]>(
    `/api/system/login-history?year=${selectedYear}`,
    fetcher.get,
  );

  const columns = [
    {
      accessorKey: "userName",
      header: "성명",
      size: 100,
      cell: ({ row }: any) => (
        <span className="flex justify-center">{row.original.userName}</span>
      ),
    },
    {
      accessorKey: "jan",
      header: "1월",
      size: 80,
      cell: ({ row }: any) => (
        <span className="flex justify-center">{row.original.jan || 0}</span>
      ),
    },
    {
      accessorKey: "feb",
      header: "2월",
      size: 80,
      cell: ({ row }: any) => (
        <span className="flex justify-center">{row.original.feb || 0}</span>
      ),
    },
    {
      accessorKey: "mar",
      header: "3월",
      size: 80,
      cell: ({ row }: any) => (
        <span className="flex justify-center">{row.original.mar || 0}</span>
      ),
    },
    {
      accessorKey: "apr",
      header: "4월",
      size: 80,
      cell: ({ row }: any) => (
        <span className="flex justify-center">{row.original.apr || 0}</span>
      ),
    },
    {
      accessorKey: "may",
      header: "5월",
      size: 80,
      cell: ({ row }: any) => (
        <span className="flex justify-center">{row.original.may || 0}</span>
      ),
    },
    {
      accessorKey: "jun",
      header: "6월",
      size: 80,
      cell: ({ row }: any) => (
        <span className="flex justify-center">{row.original.jun || 0}</span>
      ),
    },
    {
      accessorKey: "jul",
      header: "7월",
      size: 80,
      cell: ({ row }: any) => (
        <span className="flex justify-center">{row.original.jul || 0}</span>
      ),
    },
    {
      accessorKey: "aug",
      header: "8월",
      size: 80,
      cell: ({ row }: any) => (
        <span className="flex justify-center">{row.original.aug || 0}</span>
      ),
    },
    {
      accessorKey: "sep",
      header: "9월",
      size: 80,
      cell: ({ row }: any) => (
        <span className="flex justify-center">{row.original.sep || 0}</span>
      ),
    },
    {
      accessorKey: "oct",
      header: "10월",
      size: 80,
      cell: ({ row }: any) => (
        <span className="flex justify-center">{row.original.oct || 0}</span>
      ),
    },
    {
      accessorKey: "nov",
      header: "11월",
      size: 80,
      cell: ({ row }: any) => (
        <span className="flex justify-center">{row.original.nov || 0}</span>
      ),
    },
    {
      accessorKey: "decem",
      header: "12월",
      size: 80,
      cell: ({ row }: any) => (
        <span className="flex justify-center">{row.original.decem || 0}</span>
      ),
    },
  ];

  const handleRowClick = (row: LoginHistoryType) => {
    setSelectedRow(row);
  };

  return (
    <div className="relative flex-1">
      {isLoading && <Spinner />}
      <MainTable
        columns={columns}
        data={data || []}
        onRowClick={handleRowClick}
        selectedRowId={selectedRow?.userId}
        pageSize={floor}
        fitDataRows
      />
    </div>
  );
}
