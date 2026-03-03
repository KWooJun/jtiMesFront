"use client";

import MainTable from "@/components/ui/mainTable";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import { useGroupPage } from "../groupPageContext";
import { GroupType } from "../types";

export default function Table() {
    const { data, error, isLoading } = useSWR<GroupType[]>(
        `/api/system/group`,
        fetcher.get,
    );
    const { selectedRow, setSelectedRow, clientFilters, setFacetedValues } =
        useGroupPage();
    const columns = [
        {
            accessorKey: "groupName",
            header: "그룹명",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.groupName || "-"}</span>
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

    const handleRowClick = (row: GroupType) => {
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
                fitDataRows
            />
        </div>
    );
}