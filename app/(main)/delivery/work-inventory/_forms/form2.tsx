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

    const { field: statusField } = useController({ control, name: "status" });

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
                        name: "status",
                        label: "진행현황",
                        children: (
                            <select
                                value={statusField.value || ""}
                                onChange={(e) => statusField.onChange(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                                <option value="">진행현황을 선택하세요</option>
                                <option value="집진기">집진기</option>
                                <option value="벨런싱머신">벨런싱머신</option>
                                <option value="건조로">건조로</option>
                                <option value="무부하테스트">무부하테스트</option>
                            </select>
                        ),
                    },
                ]}
            />
        </FormTable>
    );
}