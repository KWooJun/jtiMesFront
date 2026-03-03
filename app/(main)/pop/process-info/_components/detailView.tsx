"use client";

import MainTable from "@/components/ui/mainTable";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import MyButton from "@/components/ui/myButton";
import Link from "next/link";
import { useProcessInfoPage } from "../processInfoPageContext";
import { ProcessDetailType } from "../types";
import { useAlert } from "@/hooks/useAlert";
import { mutate } from "swr";
import { useRouter } from "next/navigation";

export default function DetailView() {
    const router = useRouter();
    const {
        selectedRow,
        selectedProductId,
        setSelectedProductId,
        selectedDetailRow,
        setSelectedDetailRow,
    } = useProcessInfoPage();
    const { showError, showConfirm, showSuccess } = useAlert();

    const { data, isLoading } = useSWR<ProcessDetailType[]>(
        selectedProductId ? `/api/pop/process-info/${selectedProductId}` : null,
        fetcher.get,
    );

    const columns = [
        {
            accessorKey: "process",
            header: "공정",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.process}</span>
            ),
        },
        {
            accessorKey: "status",
            header: "진행현황",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.status}</span>
            ),
        },
        {
            accessorKey: "managerName",
            header: "담당자",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.managerName}</span>
            ),
        },
        {
            accessorKey: "workDate",
            header: "작업일자",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.workDate}</span>
            ),
        },
        {
            accessorKey: "remark",
            header: "비고",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.remark}</span>
            ),
        },
    ];

    const handleRowClick = (row: ProcessDetailType) => {
        setSelectedDetailRow(row);
    };

    const handleRowDoubleClick = (row: ProcessDetailType) => {
        if (row.id) {
            router.push(`/pop/process-info/edit/${row.id}`);
        }
    };

    const handleBack = () => {
        setSelectedProductId(null);
        setSelectedDetailRow({});
    };

    const handleDelete = async () => {
        if (!selectedDetailRow?.id) {
            showError("삭제할 작업을 선택해주세요.");
            return;
        }
        try {
            const confirm = await showConfirm("삭제하시겠습니까?");
            if (!confirm.isConfirmed) return;
            await fetcher.delete(`/api/pop/process-info/${selectedDetailRow.id}`);
            await mutate(`/api/pop/process-info/${selectedProductId}`);
            await mutate("/api/pop/process-info");
            setSelectedDetailRow({});
            showSuccess("작업이 성공적으로 삭제되었습니다.");
        } catch (error) {
            console.error("작업 삭제 오류:", error);
            showError("작업 삭제에 실패했습니다.");
        }
    };

    return (
        <div className="flex flex-col flex-1">
            <div className="mb-4 p-3 bg-blue-50 rounded flex justify-between items-center">
                <div>
                    <span className="text-sm text-blue-700">
                        <strong>{selectedRow?.productName}</strong> | {selectedRow?.customerName} | 입고일: {selectedRow?.storeDate}
                    </span>
                </div>
                <MyButton variant="outline" onClick={handleBack}>
                    닫기
                </MyButton>
            </div>

            <span className="flex justify-end gap-2 mb-2">
                <Link href="/pop/process-info/new">
                    <MyButton>등록</MyButton>
                </Link>
                <Link href={`/pop/process-info/edit/${selectedDetailRow?.id || ""}`}>
                    <MyButton variant="success" disabled={!selectedDetailRow?.id}>
                        수정
                    </MyButton>
                </Link>
                <MyButton
                    variant="danger"
                    disabled={!selectedDetailRow?.id}
                    onClick={handleDelete}
                >
                    삭제
                </MyButton>
            </span>

            <div className="relative flex-1">
                {isLoading && <Spinner />}
                <MainTable
                    columns={columns}
                    data={data || []}
                    onRowClick={handleRowClick}
                    onRowDoubleClick={handleRowDoubleClick}
                    selectedRowId={selectedDetailRow?.id}
                />
            </div>
        </div>
    );
}