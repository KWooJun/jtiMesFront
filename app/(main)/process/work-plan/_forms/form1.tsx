"use client";

import { Control, useController } from "react-hook-form";
import { FormTable, FormRowController, FormInput } from "@/components/ui/form";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";

interface FormProps {
    control: Control<any>;
}

export default function Form1({ control }: FormProps) {
// 사용자 목록 가져오기
    const { data: users, error, isLoading } = useSWR('/api/system/user', fetcher.get);

    const { field: managerField } = useController({
        control,
        name: "managerId",
    });

    // 디버깅 정보
    if (error) console.error("사용자 목록 로드 오류:", error);
    if (isLoading) console.log("사용자 목록 로딩 중...");
    if (users) console.log("사용자 목록:", users);

    return (
        <FormTable noForm>
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "projectId",
                        label: "프로젝트 ID",
                        children: <FormInput />,
                        disabled: true,
                    },
                    {
                        name: "productName",
                        label: "제품명",
                        children: <FormInput />,
                    },
                    {
                        name: "workContent",
                        label: "작업내용",
                        children: <FormInput />,
                    },
                ]}
            />

            <FormRowController
                control={control}
                fields={[
                    {
                        name: "managerId",
                        label: "담당자",
                        children: (
                            <select
                                value={managerField.value || ""}
                                onChange={(e) => {
                                    const value = e.target.value ? parseInt(e.target.value) : null;
                                    console.log("선택된 담당자 ID:", value);
                                    managerField.onChange(value);
                                }}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                disabled={isLoading}
                            >
                                <option value="">담당자를 선택하세요</option>
                                {users?.map((user: any) => (
                                    <option key={user.id} value={user.id}>
                                        {user.userName}
                                    </option>
                                ))}
                            </select>
                        ),
                    },
                    {
                        name: "remark",
                        label: "비고",
                        children: <FormInput />,
                    },
                ]}
            />
        </FormTable>
    );
}