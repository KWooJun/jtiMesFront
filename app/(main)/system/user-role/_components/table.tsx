"use client";

import MainTable from "@/components/ui/mainTable";
import useSWR, { mutate } from "swr";
import { useState, useEffect } from "react";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import { useUserRolePage } from "../userRolePageContext";
import { UserRoleType } from "../types";
import { useAlert } from "@/hooks/useAlert";
import MyButton from "@/components/ui/myButton";

export default function Table() {
    const { showSuccess, showError, showConfirm } = useAlert();
    const [roles, setRoles] = useState<UserRoleType[]>([]);

    const { data, error, isLoading } = useSWR<UserRoleType[]>(
        `/api/system/user-role`,
        fetcher.get,
    );

    useEffect(() => {
        if (data) setRoles(data.map(item => ({ ...item })));
    }, [data]);

    const { selectedRow, setSelectedRow, clientFilters, setFacetedValues } =
        useUserRolePage();

    const toggleHidden = (moduleId: number) => {
        setRoles((prev) =>
            prev.map((row) =>
                row.moduleId === moduleId
                    ? { ...row, isHidden: !row.isHidden }
                    : row,
            ),
        );
    };

    const toggleAll = () => {
        const allChecked = roles.every((r) => r.isHidden);
        setRoles((prev) =>
            prev.map((row) => ({ ...row, isHidden: !allChecked })),
        );
    };

    const handleSave = async () => {
        try {
            const confirm = await showConfirm("모듈숨김설정을 저장하시겠습니까?");
            if (!confirm.isConfirmed) return;

            const payload = roles.map((row) => ({
                moduleId: row.moduleId,
                isHidden: row.isHidden,
            }));

            await fetcher.post("/api/system/user-role", payload);
            await mutate(`/api/system/user-role`);
            showSuccess("모듈숨김설정이 저장되었습니다.");
        } catch (error) {
            console.error("저장 오류:", error);
            showError("저장에 실패했습니다.");
        }
    };

    const CheckBox = ({ checked, onChange }: { checked: boolean; onChange: () => void }) => (
        <span className="flex justify-center">
            <input
                type="checkbox"
                checked={checked}
                onChange={onChange}
                className="w-4 h-4 accent-blue-500 cursor-pointer"
            />
        </span>
    );

    const columns = [
        {
            accessorKey: "moduleName",
            header: "모듈명",
            cell: ({ row }: any) => (
                <span className="flex justify-center">
                    {row.original.moduleName}
                </span>
            ),
        },
        {
            accessorKey: "isHidden",
            header: "모듈숨김설정",
            cell: ({ row }: any) => (
                <CheckBox
                    checked={row.original.isHidden}
                    onChange={() => toggleHidden(row.original.moduleId)}
                />
            ),
        },
    ];

    const handleRowClick = (row: UserRoleType) => {
        setSelectedRow(row);
    };

    return (
        <div className="relative flex-1 flex flex-col">
            {isLoading && <Spinner />}
            <MainTable
                columns={columns}
                data={roles}
                onRowClick={handleRowClick}
                selectedRowId={selectedRow?.id}
                filters={clientFilters}
                onFacetedValues={setFacetedValues}
                pageSize={36}
            />

            <div className="flex justify-end items-center gap-3 mt-3">
                <MyButton variant={"danger"} onClick={toggleAll}>
                    일괄 체크/해제
                </MyButton>
                <MyButton onClick={handleSave}>
                    저장
                </MyButton>
            </div>
        </div>
    );
}