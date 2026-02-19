"use client";

import { Control, UseFormSetValue, useWatch, useController } from "react-hook-form";
import { useEffect, useRef } from "react";
import { FormTable, FormRowController, FormInput } from "@/components/ui/form";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";

interface FormProps {
    control: Control<any>;
    setValue: UseFormSetValue<any>;
}

export default function Form2({ control, setValue }: FormProps) {
    const { data: products, isLoading: productLoading } = useSWR('/api/master-data/product', fetcher.get);

    const { field: markingField } = useController({ control, name: "marking" });
    const { field: packagingField } = useController({ control, name: "packaging" });
    const { field: resultField } = useController({ control, name: "result" });

    const productId = useWatch({ control, name: "productId" });
    const isInitialMount = useRef(true);

    useEffect(() => {
        if (isInitialMount.current) {
            isInitialMount.current = false;
            return;
        }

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
                        name: "marking",
                        label: "마킹상태",
                        children: (
                            <select
                                value={markingField.value || ""}
                                onChange={(e) => markingField.onChange(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                                <option value="">마킹상태를 선택하세요</option>
                                <option value="합격">합격</option>
                                <option value="불합격">불합격</option>
                            </select>
                        ),
                    },
                ]}
            />

            <FormRowController
                control={control}
                fields={[
                    {
                        name: "packaging",
                        label: "포장상태",
                        children: (
                            <select
                                value={packagingField.value || ""}
                                onChange={(e) => packagingField.onChange(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                                <option value="">포장상태를 선택하세요</option>
                                <option value="합격">합격</option>
                                <option value="불합격">불합격</option>
                            </select>
                        ),
                    },
                    {
                        name: "result",
                        label: "분석결과",
                        children: (
                            <select
                                value={resultField.value || ""}
                                onChange={(e) => resultField.onChange(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                                <option value="">분석결과를 선택하세요</option>
                                <option value="합격">합격</option>
                                <option value="불합격">불합격</option>
                            </select>
                        ),
                    },
                    {
                        name: "detailContent",
                        label: "상세내용",
                        children: <FormInput />,
                    },
                ]}
            />
        </FormTable>
    );
}