"use client";

import {
    FormTable,
    FormRowController,
    FormInput,
} from "@/components/ui/form";
import { Control } from "react-hook-form";
import { SopType } from "../types";

interface Form2Props {
    control: Control<SopType>;
}

export default function Form2({ control }: Form2Props) {
    return (
        <FormTable noForm>
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "workName",
                        label: "SOP 명",
                        children: <FormInput />,
                    },
                    {
                        name: "workContent",
                        label: "SOP 내용",
                        children: <FormInput />,
                    },
                    {
                        name: "version",
                        label: "버전",
                        children: <FormInput />,
                    },
                ]}
            />

            <FormRowController
                control={control}
                fields={[
                    {
                        name: "revisionDate",
                        label: "개정일",
                        children: <FormInput type="date" />,
                    },
                    {
                        name: "status",
                        label: "상태",
                        children: (
                            <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                                <option value="">상태를 선택하세요.</option>
                                <option value="사용">사용</option>
                                <option value="미사용">미사용</option>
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