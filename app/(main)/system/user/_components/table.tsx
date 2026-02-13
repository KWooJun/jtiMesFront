"use client";

import MainTable from "@/components/ui/mainTable";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import { useUserPage } from "../userPageContext";
import { UserType } from "../types";

export default function Table() {
    const { data, error, isLoading } = useSWR<UserType[]>(
        `/api/system/user/user`,
        fetcher.get,
    );
    const { selectedRow, setSelectedRow, clientFilters, setFacetedValues } =
        useUserPage();
    const columns = [
        {
            accessorKey: "email",
            header: "이메일",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.email}</span>
            ),
        },
        {
            accessorKey: "userName",
            header: "성명",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.userName}</span>
            ),
        },
        {
            accessorKey: "phone",
            header: "연락처",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.phone}</span>
            ),
        },
        {
            accessorKey: "socialSecurityNumber",
            header: "주민등록번호",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.socialSecurityNumber}</span>
            ),
        },
        {
            accessorKey: "hireDate",
            header: "입사일",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.hireDate}</span>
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

    const handleRowClick = (row: UserType) => {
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