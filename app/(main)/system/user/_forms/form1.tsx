"use client";

import { Control, UseFormSetValue } from "react-hook-form";
import { FormTable, FormRowController, FormInput } from "@/components/ui/form";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";

interface FormProps {
    control: Control<any>;
    setValue: UseFormSetValue<any>;
}

interface GroupOption {
    id: number;
    groupName: string;
}

export default function Form({ control, setValue }: FormProps) {
    const { data: groups, isLoading } = useSWR<GroupOption[]>(
        "/api/system/group",
        fetcher.get,
    );

    return (
        <FormTable noForm>
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "email",
                        label: "이메일",
                        children: <FormInput />,
                    },
                    {
                        name: "userName",
                        label: "성명",
                        children: <FormInput />,
                    },
                    {
                        name: "socialSecurityNumber",
                        label: "주민등록번호",
                        children: <FormInput />,
                    },
                ]}
            />
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "phone",
                        label: "연락처",
                        children: <FormInput />,
                    },
                    {
                        name: "hireDate",
                        label: "입사일",
                        children: <FormInput type={"date"}/>,
                    },
                    {
                        name: "groupId",
                        label: "그룹",
                        children: (
                            <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                                <option value="">선택해주세요</option>
                                {groups?.map((group) => (
                                    <option key={group.id} value={group.id}>
                                        {group.groupName}
                                    </option>
                                ))}
                            </select>
                        ),
                    },
                ]}
            />
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "isUsed",
                        label: "사용여부",
                        children: (
                            <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                                <option value="true">사용</option>
                                <option value="false">미사용</option>
                            </select>
                        ),
                    },
                ]}
            />
        </FormTable>
    );
}