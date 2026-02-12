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
                        name: "storeType",
                        label: "입고분류",
                        children: (
                            <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                                <option value=""></option>
                                <option value="신규입고">신규입고</option>
                                <option value="신규제작">신규제작</option>
                                <option value="재입고">재입고</option>
                                <option value="A/S">A/S</option>
                            </select>
                        ),
                    }
                ]}
            />
        </FormTable>
    );
}
