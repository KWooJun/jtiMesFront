"use client";

import { Control } from "react-hook-form";
import { FormTable, FormRowController, FormInput } from "@/components/ui/form";

interface FormProps {
    control: Control<any>;
}

export default function Form({ control }: FormProps) {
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
                        name: "marking",
                        label: "마킹상태",
                        children: <FormInput />,
                    },
                ]}
            />

            <FormRowController
                control={control}
                fields={[
                    {
                        name: "packaging",
                        label: "포장상태",
                        children: <FormInput />,
                    },
                    {
                        name: "result",
                        label: "분석결과",
                        children: <FormInput />,
                    },
                    {
                        name: "detailContent",
                        label: "상세내용",
                        children: <FormInput type="date" />,
                    },
                ]}
            />
        </FormTable>
    );
}
