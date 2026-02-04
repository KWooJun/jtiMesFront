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
        <FormTable>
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
                        children: <FormInput />,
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