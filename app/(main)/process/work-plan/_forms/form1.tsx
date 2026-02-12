"use client";

import { Control, UseFormSetValue, useController, useWatch } from "react-hook-form";
import { useEffect } from "react";
import { FormTable, FormRowController, FormInput } from "@/components/ui/form";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";

interface FormProps {
    control: Control<any>;
    setValue: UseFormSetValue<any>;
}

export default function Form1({ control, setValue }: FormProps) {
    const { data: users, isLoading: userLoading } = useSWR('/api/system/user', fetcher.get);
    const { data: products, isLoading: productLoading } = useSWR('/api/master-data/product', fetcher.get);

    const { field: managerField } = useController({
        control,
        name: "managerId",
    });

    const productId = useWatch({ control, name: "productId" });

    useEffect(() => {
        if (productId) {
            fetcher.get(`/api/master-data/product/${productId}`)
                .then((res: any) => {
                    setValue("projectId", res.message ?? "");
                })
                .catch((err: any) => {
                    console.error("제품 상세 조회 오류:", err);
                });
        } else {
            setValue("projectId", "");
        }
    }, [productId, setValue]);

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
                        name: "productId",
                        label: "제품명",
                        children: (
                            <select
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                disabled={productLoading}
                            >
                                <option value="">제품을 선택하세요</option>
                                {products?.map((product: any) => (
                                    <option key={product.id} value={product.id}>
                                        {product.productName}
                                    </option>
                                ))}
                            </select>
                        ),
                    },
                    {
                        name: "workContent",
                        label: "작업내용",
                        children: <FormInput />,
                    },
                ]}
            />

            <FormRowController
                control={control}
                fields={[
                    {
                        name: "managerId",
                        label: "담당자",
                        children: (
                            <select
                                value={managerField.value || ""}
                                onChange={(e) => {
                                    const value = e.target.value ? parseInt(e.target.value) : null;
                                    managerField.onChange(value);
                                }}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                disabled={userLoading}
                            >
                                <option value="">담당자를 선택하세요</option>
                                {users?.map((user: any) => (
                                    <option key={user.id} value={user.id}>
                                        {user.userName}
                                    </option>
                                ))}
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