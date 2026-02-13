"use client";

import MainTable from "@/components/ui/mainTable";
import useSWR, { mutate } from "swr";
import { useState, useEffect } from "react";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import { useGroupRolePage } from "../groupRolePageContext";
import { useAlert } from "@/hooks/useAlert";
import MyButton from "@/components/ui/myButton";

interface RoleRow {
    id?: number;
    groupId: number;
    moduleId: number;
    moduleName: string;
    masterMode: boolean;
    readRole: boolean;
    createRole: boolean;
    updateRole: boolean;
    deleteRole: boolean;
}

export default function Table2() {
    const { selectedGroup } = useGroupRolePage();
    const { showSuccess, showError, showConfirm } = useAlert();
    const [roles, setRoles] = useState<RoleRow[]>([]);

    const { data, isLoading } = useSWR<RoleRow[]>(
        selectedGroup?.id ? `/api/system/group-role/${selectedGroup.id}` : null,
        fetcher.get,
    );

    useEffect(() => {
        if (data) {
            setRoles(data.map(item => ({ ...item })));
        }
    }, [data]);

    const toggleRole = (moduleId: number, field: string) => {
        setRoles(prev => {
            return prev.map(row => {
                if (row.moduleId !== moduleId) return row;
                const updated = { ...row };

                if (field === "masterMode") {
                    const newValue = !updated.masterMode;
                    updated.masterMode = newValue;
                    updated.readRole = newValue;
                    updated.createRole = newValue;
                    updated.updateRole = newValue;
                    updated.deleteRole = newValue;
                } else {
                    (updated as any)[field] = !(updated as any)[field];
                    updated.masterMode = updated.readRole && updated.createRole && updated.updateRole && updated.deleteRole;
                }
                return updated;
            });
        });
    };

    const toggleAll = () => {
        const allChecked = roles.every(r => r.masterMode);
        setRoles(prev =>
            prev.map(row => ({
                ...row,
                masterMode: !allChecked,
                readRole: !allChecked,
                createRole: !allChecked,
                updateRole: !allChecked,
                deleteRole: !allChecked,
            }))
        );
    };

    const clearAll = () => {
        setRoles(prev =>
            prev.map(row => ({
                ...row,
                masterMode: false,
                readRole: false,
                createRole: false,
                updateRole: false,
                deleteRole: false,
            }))
        );
    };

    const handleSave = async () => {
        try {
            const confirm = await showConfirm("그룹권한을 저장하시겠습니까?");
            if (!confirm.isConfirmed) return;

            const payload = roles.map(row => ({
                groupId: selectedGroup.id,
                moduleId: row.moduleId,
                masterMode: row.masterMode,
                readRole: row.readRole,
                createRole: row.createRole,
                updateRole: row.updateRole,
                deleteRole: row.deleteRole,
            }));

            await fetcher.post("/api/system/group-role", payload);
            await mutate(`/api/system/group-role/${selectedGroup.id}`);
            showSuccess("그룹권한이 저장되었습니다.");
        } catch (error) {
            console.error("그룹권한 저장 오류:", error);
            showError("그룹권한 저장에 실패했습니다.");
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
                <span className="flex justify-center">{row.original.moduleName}</span>
            ),
        },
        {
            accessorKey: "masterMode",
            header: "일괄체크",
            cell: ({ row }: any) => (
                <CheckBox
                    checked={row.original.masterMode}
                    onChange={() => toggleRole(row.original.moduleId, "masterMode")}
                />
            ),
        },
        {
            accessorKey: "readRole",
            header: "조회",
            cell: ({ row }: any) => (
                <CheckBox
                    checked={row.original.readRole}
                    onChange={() => toggleRole(row.original.moduleId, "readRole")}
                />
            ),
        },
        {
            accessorKey: "createRole",
            header: "등록",
            cell: ({ row }: any) => (
                <CheckBox
                    checked={row.original.createRole}
                    onChange={() => toggleRole(row.original.moduleId, "createRole")}
                />
            ),
        },
        {
            accessorKey: "updateRole",
            header: "수정",
            cell: ({ row }: any) => (
                <CheckBox
                    checked={row.original.updateRole}
                    onChange={() => toggleRole(row.original.moduleId, "updateRole")}
                />
            ),
        },
        {
            accessorKey: "deleteRole",
            header: "삭제",
            cell: ({ row }: any) => (
                <CheckBox
                    checked={row.original.deleteRole}
                    onChange={() => toggleRole(row.original.moduleId, "deleteRole")}
                />
            ),
        },
    ];

    if (!selectedGroup?.id) {
        return (
            <div className="flex items-center justify-center h-full text-gray-400">
                왼쪽에서 그룹을 선택해주세요.
            </div>
        );
    }

    return (
        <div className="relative flex-1 flex flex-col">
            {isLoading && <Spinner />}
            <MainTable
                columns={columns}
                data={roles}
                pageSize={36}
            />

            <div className="flex justify-end items-center gap-3 mt-3">
                <MyButton variant={"danger"} onClick={toggleAll}>
                    전체 등록/해제
                </MyButton>
                <MyButton onClick={handleSave}>
                    저장
                </MyButton>
            </div>
        </div>
    );
}