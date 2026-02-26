"use client";

import MainTable from "@/components/ui/mainTable";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import { useRepairHistoryPage } from "../repairHistoryPageContext";
import { RepairHistoryType } from "../types";

export default function Table2() {
    const { selectedStoreId, selectedDetailRow, setSelectedDetailRow, clientFilters, setFacetedValues } =
        useRepairHistoryPage();
// Table2에서
    console.log("selectedStoreId:", selectedStoreId);
    // selectedStoreId를 사용 (변경되지 않음)
    const { data, error, isLoading } = useSWR<RepairHistoryType[]>(
        selectedStoreId ? `/api/delivery/repair-history/${selectedStoreId}` : null,
        fetcher.get,
    );

    const columns = [
        {
            accessorKey: "id",
            header: "PK",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.id || "-"}</span>
            ),
            meta: { hidden: true }
        },
        {
            accessorKey: "historyId",
            header: "PK",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.historyId || "-"}</span>
            ),
            meta: { hidden: true }
        },
        {
            accessorKey: "projectId",
            header: "프로젝트 ID",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.projectId || "-"}</span>
            ),
        },
        {
            accessorKey: "storeDate",
            header: "입고일",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.storeDate || "-"}</span>
            ),
            meta: { width: 100 }
        },
        {
            accessorKey: "deliveryDate",
            header: "출고일",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.deliveryDate || "-"}</span>
            ),
            meta: { width: 100 }
        },
        {
            accessorKey: "createdAt",
            header: "수리일",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.createdAt || "-"}</span>
            ),
            meta: { width: 100 }
        },
        {
            accessorKey: "repairContent",
            header: "수리내역",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.repairContent || "-"}</span>
            ),
        },
        {
            accessorKey: "fileName",
            header: "첨부파일",
            cell: ({ row }: any) => {
                const fileNames = row.original.fileName;
                const fileIds = row.original.fileId;
                if (!fileNames || fileNames.length === 0) {
                    return <span className="flex justify-center text-gray-400">-</span>;
                }

                const handleDownload = async (fileId: number, fileName: string, e: React.MouseEvent) => {
                    e.stopPropagation();
                    try {
                        const response = await fetch(`/api/delivery/repair-history-file/download/${fileId}`);
                        if (!response.ok) throw new Error("다운로드 실패");
                        const blob = await response.blob();
                        const url = window.URL.createObjectURL(blob);
                        const a = document.createElement("a");
                        a.href = url;
                        a.download = fileName;
                        document.body.appendChild(a);
                        a.click();
                        window.URL.revokeObjectURL(url);
                        document.body.removeChild(a);
                    } catch (error) {
                        console.error("파일 다운로드 오류:", error);
                    }
                };


  const columns = [
    {
      accessorKey: "id",
      header: "PK",
      cell: ({ row }: any) => (
        <span className="flex justify-center">{row.original.id || "-"}</span>
      ),
      meta: { hidden: true },
    },
    {
      accessorKey: "projectId",
      header: "프로젝트 ID",
      cell: ({ row }: any) => (
        <span className="flex justify-center">
          {row.original.projectId || "-"}
        </span>
      ),
    },
    {
      accessorKey: "storeDate",
      header: "입고일",
      cell: ({ row }: any) => (
        <span className="flex justify-center">
          {row.original.storeDate || "-"}
        </span>
      ),
      meta: { width: 100 },
    },
    {
      accessorKey: "deliveryDate",
      header: "출고일",
      cell: ({ row }: any) => (
        <span className="flex justify-center">
          {row.original.deliveryDate || "-"}
        </span>
      ),
      meta: { width: 100 },
    },
    {
      accessorKey: "createdAt",
      header: "수리일",
      cell: ({ row }: any) => (
        <span className="flex justify-center">
          {row.original.createdAt || "-"}
        </span>
      ),
      meta: { width: 100 },
    },
    {
      accessorKey: "repairContent",
      header: "수리내역",
      cell: ({ row }: any) => (
        <span className="flex justify-center">
          {row.original.repairContent || "-"}
        </span>
      ),
    },
    {
      accessorKey: "fileName",
      header: "첨부파일",
      cell: ({ row }: any) => {
        const fileNames = row.original.fileName;
        const fileIds = row.original.fileId;
        if (!fileNames || fileNames.length === 0) {
          return <span className="flex justify-center text-gray-400">-</span>;
        }

        const handleDownload = async (
          fileId: number,
          fileName: string,
          e: React.MouseEvent,
        ) => {
          e.stopPropagation();
          try {
            const response = await fetch(
              `/api/delivery/repair-history-file/download/${fileId}`,
            );
            if (!response.ok) throw new Error("다운로드 실패");
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = fileName;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
          } catch (error) {
            console.error("파일 다운로드 오류:", error);
          }
        };
        
        return (
          <div className="flex justify-start gap-1 flex-wrap">
            {fileNames.map((name: string, idx: number) => (
              <button
                key={idx}
                type="button"
                onClick={(e) => handleDownload(fileIds[idx], name, e)}
                className="text-sm text-blue-600 hover:text-blue-800 hover:underline cursor-pointer"
              >
                {name}
              </button>
            ))}
          </div>
        );
      },
      meta: { width: 250 },
    },
  ];

  const handleRowClick = (row: RepairHistoryType) => {
    setSelectedDetailRow(row); // Table2의 선택 행만 변경
  };

  if (!selectedStoreId) {
    return (
        <div
                className="flex items-center justify-center"
                style={{ height: "100%", minHeight: "400px" }}
            >
                <span className="text-gray-500">옆 테이블에서 항목을 선택해주세요.</span>
            </div>
    );
  }

  return (
    <div className="relative flex-1">
      {isLoading && <Spinner />}
      <MainTable
        columns={columns}
        data={data || []}
        onRowClick={handleRowClick}
        selectedRowId={selectedDetailRow?.id}
        filters={clientFilters}
        onFacetedValues={setFacetedValues}
        pageSize={30}
      />
    </div>
  );
}
