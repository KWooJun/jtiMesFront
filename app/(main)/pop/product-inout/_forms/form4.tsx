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
                        name: "productName",
                        label: "제품명",
                        children: <FormInput />,
                    }
                ]}
            />
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "customerName",
                        label: "업체명",
                        children: <FormInput />,
                        disabled: true,
                    }
                ]}
            />
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "status",
                        label: "진행현황",
                        children: (
                            <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                                <option value=""></option>
                                <option value="출고검사중">출고검사중</option>
                                <option value="출고중">출고중</option>
                                <option value="출고완료">출고완료</option>
                            </select>
                        ),
                    },
                ]}
            />
        </FormTable>
    );
}
