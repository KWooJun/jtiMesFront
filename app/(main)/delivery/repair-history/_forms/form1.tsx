"use client";

import { Control, useController } from "react-hook-form";
import { FormTable, FormRowController, FormInput } from "@/components/ui/form";

interface FormProps {
    control: Control<any>;
}

export default function Form({ control }: FormProps) {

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
                        name: "repairContent",
                        label: "수리내역",
                        children: <FormInput />,
                    },
                    {
                        name: "createdAt",
                        label: "수리일",
                        children: <FormInput type="date"/>,
                    }
                ]}
            />
        </FormTable>
    );
}