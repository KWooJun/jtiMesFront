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

    const { field: storeDivisionField } = useController({ control, name: "storeDivision" });

    const productId = useWatch({ control, name: "productId" });
    const isInitialMount = useRef(true);

    useEffect(() => {
        if (isInitialMount.current) {
            isInitialMount.current = false;
            return;
        }

        if (productId) {
            fetcher.get(`/api/master-data/customer/${productId}`)
                .then((res: any) => {
                    setValue("customerName", res.message ?? "");
                })
                .catch((err: any) => {
                    console.error("업체명 조회 오류:", err);
                });
        } else {
            setValue("customerName", "");
        }
    }, [productId, setValue]);

    return (
        <FormTable noForm>
            <FormRowController
                control={control}
                fields={[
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
                    },
                ]}
            />
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "storeDivision",
                        label: "입고분류",
                        children: (
                            <select
                                value={storeDivisionField.value || ""}
                                onChange={(e) => storeDivisionField.onChange(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                                <option value="">입고분류를 선택하세요</option>
                                <option value="신규입고">신규입고</option>
                                <option value="신규제작">신규제작</option>
                                <option value="재입고">재입고</option>
                                <option value="A/S">A/S</option>
                            </select>
                        ),
                    },
                ]}
            />
        </FormTable>
    );
}