"use client";

import MainTable from "@/components/ui/mainTable";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import { useQualityAnalysisPage } from "../qualityAnalysisPageContext";
import { QualityAnalysisType } from "../types";
import {useState} from "react";
import {useRouter} from "next/navigation";

export default function Table() {
    const router = useRouter();

    const handleRowDoubleClick = (row: QualityAnalysisType) => {
        if (row.id) {
            router.push(`/delivery/quality-analysis/edit/${row.id}`);
        }
    };

    const { data, error, isLoading } = useSWR<QualityAnalysisType[]>(
        `/api/delivery/qualityAnalysis`,
        fetcher.get,
    );
    const { selectedRow, setSelectedRow, clientFilters, setFacetedValues } =
        useQualityAnalysisPage();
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
            accessorKey: "productId",
            header: "제품PK",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.productId || "-"}</span>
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
            accessorKey: "productName",
            header: "제품명",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.productName || "-"}</span>
            ),
        },
        {
            accessorKey: "marking",
            header: "마킹상태",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.marking || "-"}</span>
            ),
        },
        {
            accessorKey: "packaging",
            header: "포장상태",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.packaging || "-"}</span>
            ),
        },
        {
            accessorKey: "userName",
            header: "담당자",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.userName || "-"} </span>
            ),
        },
        {
            accessorKey: "result",
            header: "분석결과",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.result || "-"} </span>
            ),
        },
        {
            accessorKey: "createdAt",
            header: "등록일",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.createdAt || "-"} </span>
            ),
        },
        {
            accessorKey: "detailContent",
            header: "상세내용",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.detailContent || "-"} </span>
            ),
        }
    ];

    const handleRowClick = (row: QualityAnalysisType) => {
        setSelectedRow(row);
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
                fitDataRows
            />
        </div>
    );
}
