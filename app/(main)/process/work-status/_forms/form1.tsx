"use client";

import { Control, useController } from "react-hook-form";
import { FormTable, FormRowController, FormInput } from "@/components/ui/form";

interface FormProps {
    control: Control<any>;
}

export default function Form({ control }: FormProps) {
    // const { data: users } = useSWR('/api/system/user/getUserList', fetcher.get);

    const { field: managerField } = useController({
        control,
        name: "managerId",
    });

    return (
        <FormTable noForm>
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "process",
                        label: "공정",
                        children: <FormInput />,
                    },
                    {
                        name: "status",
                        label: "진행현황",
                        children: <FormInput />,
                    },
                    {
                        name: "workDate",
                        label: "작업일자",
                        children: <FormInput type="date"/>,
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