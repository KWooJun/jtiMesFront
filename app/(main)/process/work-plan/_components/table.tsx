"use client";

import MainTable from "@/components/ui/mainTable";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import { useWorkPlanPage } from "../workPlanPageContext";
import { WorkPlanType } from "../types";
import { useRouter } from "next/navigation";

export default function Table() {
    const router = useRouter();
    const { data, error, isLoading } = useSWR<WorkPlanType[]>(
        `/api/process/work-plan`,
        fetcher.get,
    );
    const { selectedRow, setSelectedRow, clientFilters, setFacetedValues } =
        useWorkPlanPage();

    const handleRowClick = (row: WorkPlanType) => {
        setSelectedRow(row);
    };


    const handleEdit = async (row: any) => {
        try {
            // 최신 데이터를 API에서 직접 조회
            const freshData = await fetcher.get(`/api/process/work-plan/${row.id}`);

            let files = [];
            if (Array.isArray(freshData.fileIdList) && Array.isArray(freshData.fileNameList)) {
                files = freshData.fileIdList.map((id: number, index: number) => ({
                    fileId: id,
                    fileName: freshData.fileNameList[index] || '',
                }));
            }

            if (files.length === 0) {
                files = [{ fileId: null, fileName: "" }];
            }

            const rowData = {
                ...freshData,
                files: files,
                managerId: parseInt(freshData.managerId) || freshData.managerId,
            };

            setSelectedRow(rowData);
            router.push(`/process/work-plan/edit/${row.id}`);
        } catch (error) {
            console.error("데이터 조회 오류:", error);
            showError("데이터를 불러오는데 실패했습니다.");
        }
    };

    const columns = [
        {
            accessorKey: "projectId",
            header: "프로젝트 ID",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.projectId || "-"}</span>
            ),
        },
        {
            accessorKey: "productName",
            header: "제품명",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.productName || "-"}</span>
            ),
        },
        {
            accessorKey: "workContent",
            header: "작업내용",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.workContent || "-"}</span>
            ),
        },
        {
            accessorKey: "writerName",
            header: "작성자",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.writerName || "-"}</span>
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
                    e.stopPropagation(); // 행 클릭 이벤트 방지
                    try {
                        const response = await fetch(`/api/process/work-plan-file/download/${fileId}`);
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
            accessorKey: "storeDate",
            header: "입고일",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.storeDate || "-"} </span>
            ),
        },
        {
            accessorKey: "expectedDeliveryDate",
            header: "납품예정일",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.expectedDeliveryDate || "-"} </span>
            ),
        },
        {
            accessorKey: "managerName",
            header: "담당자",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.managerName || "-"} </span>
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
                pageSize={25}
            />
        </div>
    );
}