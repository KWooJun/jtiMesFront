"use client";

import { Control, UseFormSetValue, useWatch } from "react-hook-form";
import { useEffect } from "react";
import { FormTable, FormRowController, FormInput } from "@/components/ui/form";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";

interface FormProps {
    control: Control<any>;
    setValue: UseFormSetValue<any>;
}

export default function Form({ control, setValue }: FormProps) {
    return (
        <FormTable noForm>
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "groupName",
                        label: "그룹명",
                        children: <FormInput />,
                    },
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