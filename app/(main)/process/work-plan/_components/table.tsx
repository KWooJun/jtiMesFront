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


    const handleEdit = (row: any) => {
        // 파일 정보를 배열로 변환 - 이미 배열인 경우와 문자열인 경우 모두 처리
        let files = [];

        if (Array.isArray(row.fileIdList) && Array.isArray(row.fileNameList)) {
            // 배열인 경우
            files = row.fileIdList.map((id: number, index: number) => ({
                fileId: id,
                fileName: row.fileNameList[index] || '',
            }));
        } else if (row.fileIdList && row.fileNameList) {
            // 문자열인 경우 (기존 로직)
            files = row.fileIdList.split(',').map((id: string, index: number) => {
                const fileNames = row.fileNameList.split(',');
                return {
                    fileId: parseInt(id.trim()),
                    fileName: fileNames[index]?.trim() || '',
                };
            });
        }

        // 파일이 없는 경우 기본값
        if (files.length === 0) {
            files = [{ fileId: null, fileName: "" }];
        }

        const rowData = {
            ...row,
            files: files,
            // managerId를 숫자로 변환
            managerId: parseInt(row.managerId) || row.managerId,
        };

        console.log("수정할 데이터:", rowData);
        setSelectedRow(rowData);
        // ID를 포함한 경로로 변경
        router.push(`/process/work-plan/edit/${row.id}`);
    };

    const columns = [
        {
            accessorKey: "projectId",
            header: "프로젝트 ID",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.projectId}</span>
            ),
        },
        {
            accessorKey: "productName",
            header: "제품명",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.productName}</span>
            ),
        },
        {
            accessorKey: "workContent",
            header: "작업내용",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.workContent}</span>
            ),
        },
        {
            accessorKey: "writerName",
            header: "작성자",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.writerName}</span>
            ),
        },
        {
            accessorKey: "fileNameList",
            header: "첨부파일",
            cell: ({ row }: any) => {
                const fileNames = row.original.fileNameList;
                if (!fileNames || fileNames.length === 0) {
                    return <span className="flex justify-center text-gray-400">-</span>;
                }

                // 배열을 쉼표로 구분하여 표시
                return (
                    <span className="flex justify-center text-sm">
                        {fileNames.join(', ')}
                    </span>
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
                <span className="flex justify-center">{row.original.storeDate} </span>
            ),
        },
        {
            accessorKey: "expectedDeliveryDate",
            header: "납품예정일",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.expectedDeliveryDate} </span>
            ),
        },
        {
            accessorKey: "managerName",
            header: "담당자",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.managerName} </span>
            ),
        },
        {
            accessorKey: "remark",
            header: "비고",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.remark} </span>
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
                pageSize={20}
            />
        </div>
    );
}