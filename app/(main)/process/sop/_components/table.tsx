"use client";

import MainTable from "@/components/ui/mainTable";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import { useSopPage } from "../sopPageContext";
import { SopType } from "../types";

export default function Table() {
    const { data, error, isLoading } = useSWR<SopType[]>(
        `/api/process/sop`,
        fetcher.get,
    );
    const { selectedRow, setSelectedRow, clientFilters, setFacetedValues } =
        useSopPage();
    const columns = [
        {
            accessorKey: "id",
            header: "SOP_PK",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.id || "-"}</span>
            ),
            meta: { hidden: true }
        },
        {
            accessorKey: "workName",
            header: "SOP 명",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.workName || "-"}</span>
            ),
        },
        {
            accessorKey: "workContent",
            header: "SOP 내용",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.workContent || "-"}</span>
            ),
        },
        {
            accessorKey: "fileNameList",
            header: "첨부파일",
            cell: ({ row }: any) => {
                const fileNames = row.original.fileNameList;
                const fileIds = row.original.fileIdList;
                if (!fileNames || fileNames.length === 0) {
                    return <span className="flex justify-center text-gray-400">-</span>;
                }

                const handleDownload = async (fileId: number, fileName: string, e: React.MouseEvent) => {
                    e.stopPropagation();
                    try {
                        const response = await fetch(`/api/process/sop-file/download/${fileId}`);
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
                    <div className="flex justify-center gap-1 flex-wrap">
                        {fileNames.map((name: string, idx: number) => (
                            <button
                                key={idx}
                                type="button"
                                onClick={(e) => handleDownload(fileIds[idx], name, e)}
                                className="text-sm text-blue-600 hover:text-blue-800 hover:underline"
                            >
                                {name}
                            </button>
                        ))}
                    </div>
                );
            },
        },
        {
            accessorKey: "fileIdList",
            header: "파일 ID",
            cell: ({ row }: any) => {
                const fileIds = row.original.fileIdList;
                if (!fileIds || fileIds.length === 0) {
                    return <span className="flex justify-center text-gray-400">-</span>;
                }

                return (
                    <span className="flex justify-center text-sm">
                        {fileIds.join(', ')}
                    </span>
                );
            },
            meta: { hidden: true }
        },
        {
            accessorKey: "revisionDate",
            header: "개정일",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.revisionDate || "-"}</span>
            ),
        },
        {
            accessorKey: "status",
            header: "상태",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.status || "-"}</span>
            ),
        },
        {
            accessorKey: "remark",
            header: "비고",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.remark || "-"} </span>
            ),
        }
    ];

    const handleRowClick = (row: SopType) => {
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
        </div>
    );
}