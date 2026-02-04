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
                        name: "workType",
                        label: "작업유형",
                        children: <FormInput />,
                    },
                ]}
            />

            <FormRowController
                control={control}
                fields={[
                    {
                        name: "workContent",
                        label: "작업내용",
                        children: <FormInput />,
                    },
                    {
                        name: "state",
                        label: "진행현황",
                        children: <FormInput />,
                    },
                    {
                        name: "workDate",
                        label: "작업일자",
                        children: <FormInput type="date" />,
                    },
                ]}
            />

            <FormRowController
                control={control}
                fields={[
                    {
                        name: "startTime",
                        label: "시작시간",
                        children: <FormInput type="time" />,
                    },
                    {
                        name: "endTime",
                        label: "종료시간",
                        children: <FormInput type="time" />,
                    },
                ]}
            />
        </FormTable>
    );
}
