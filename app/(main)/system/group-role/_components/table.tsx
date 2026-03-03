"use client";

import MainTable from "@/components/ui/mainTable";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import { useGroupRolePage } from "../groupRolePageContext";

export default function Table() {
    const { data, isLoading } = useSWR(
        `/api/system/group`,
        fetcher.get,
    );
    const { selectedGroup, setSelectedGroup, clientFilters, setFacetedValues } =
        useGroupRolePage();

    const columns = [
        {
            accessorKey: "groupName",
            header: "그룹명",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.groupName}</span>
            ),
        },
    ];

    const handleRowClick = (row: any) => {
        setSelectedGroup(row);
    };

    return (
        <div className="relative flex-1">
            {isLoading && <Spinner />}
            <MainTable
                columns={columns}
                data={data || []}
                onRowClick={handleRowClick}
                selectedRowId={selectedGroup?.id}
                filters={clientFilters}
                onFacetedValues={setFacetedValues}
                fitDataRows
            />
        </div>
    );
}