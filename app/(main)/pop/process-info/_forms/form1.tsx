"use client";

import { Control, useController } from "react-hook-form";
import { FormTable, FormRowController, FormInput } from "@/components/ui/form";

interface FormProps {
    control: Control<any>;
}

export default function Form1({ control }: FormProps) {
    const { field: processField } = useController({ control, name: "process" });
    const { field: statusField } = useController({ control, name: "status" });

    return (
        <FormTable noForm>
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "process",
                        label: "공정",
                        children: (
                            <select
                                value={processField.value || ""}
                                onChange={(e) => processField.onChange(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                                <option value="">공정을 선택하세요</option>
                                <option value="집진기">집진기</option>
                                <option value="벨런싱머신">벨런싱머신</option>
                                <option value="건조로">건조로</option>
                                <option value="무부하테스트">무부하테스트</option>
                            </select>
                        ),
                    },
                ]}
            />
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "status",
                        label: "진행현황",
                        children: (
                            <select
                                value={statusField.value || ""}
                                onChange={(e) => statusField.onChange(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                                <option value="">진행현황을 선택하세요</option>
                                <option value="작업전">작업전</option>
                                <option value="작업중">작업중</option>
                                <option value="작업중지">작업중지</option>
                                <option value="작업완료">작업완료</option>
                            </select>
                        ),
                    },
                ]}
            />
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "workDate",
                        label: "작업일자",
                        children: <FormInput type="date" />,
                    },
                ]}
            />
        </FormTable>
    );
}