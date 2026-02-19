"use client";

import { Control, useController } from "react-hook-form";
import { FormTable, FormRowController, FormInput } from "@/components/ui/form";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";

interface FormProps {
    control: Control<any>;
}

export default function Form1({ control }: FormProps) {
    const { data: repairContents, isLoading: repairContentLoading } = useSWR('/api/master-data/common-code/repairContent', fetcher.get);

    const { field: repairContentField } = useController({ control, name: "repairContent" });

    return (
        <FormTable noForm>
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "repairContent",
                        label: "수리내역",
                        children: (
                            <select
                                value={repairContentField.value || ""}
                                onChange={(e) => repairContentField.onChange(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                disabled={repairContentLoading}
                            >
                                <option value="">수리내역을 선택하세요</option>
                                {repairContents?.map((item: any) => (
                                    <option key={item.id} value={item.codeName}>
                                        {item.codeName}
                                    </option>
                                ))}
                            </select>
                        ),
                    },
                    {
                        name: "createdAt",
                        label: "수리일",
                        children: <FormInput type="date" />,
                    },
                ]}
            />
        </FormTable>
    );
}