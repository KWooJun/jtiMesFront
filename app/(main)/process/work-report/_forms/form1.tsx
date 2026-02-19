"use client";

import {Control, useController, UseFormSetValue, useWatch} from "react-hook-form";
import { FormTable, FormRowController, FormInput } from "@/components/ui/form";
import useSWR from "swr";
import {fetcher} from "@/libs/fetcher";
import {useEffect} from "react";

interface FormProps {
    control: Control<any>;
    setValue: UseFormSetValue<any>;
}

export default function Form({ control, setValue }: FormProps) {
    const { data: products, isLoading: productLoading } = useSWR('/api/master-data/product', fetcher.get);
    const { data: workTypes, isLoading: workTypeLoading } = useSWR('/api/master-data/common-code/workType', fetcher.get);
    const { data: workContents, isLoading: workContentLoading } = useSWR('/api/master-data/common-code/workContent', fetcher.get);

    const { field: productField } = useController({
        control,
        name: "productId",
    });

    const { field: workTypeField } = useController({
        control,
        name: "workType",
    });

    const { field: workContentField } = useController({
        control,
        name: "workContent",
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
                                value={productField.value || ""}
                                onChange={(e) => {
                                    const value = e.target.value ? parseInt(e.target.value) : null;
                                    productField.onChange(value);
                                }}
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
                        name: "workType",
                        label: "작업유형",
                        children: (
                            <select
                                value={workTypeField.value || ""}
                                onChange={(e) => {
                                    workTypeField.onChange(e.target.value);
                                }}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                disabled={workTypeLoading}
                            >
                                <option value="">작업유형을 선택하세요</option>
                                {workTypes?.map((item: any) => (
                                    <option key={item.id} value={item.codeName}>
                                        {item.codeName}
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
                        name: "workContent",
                        label: "작업내용",
                        children: (
                            <select
                                value={workContentField.value || ""}
                                onChange={(e) => {
                                    workContentField.onChange(e.target.value);
                                }}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                disabled={workContentLoading}
                            >
                                <option value="">작업내용을 선택하세요</option>
                                {workContents?.map((item: any) => (
                                    <option key={item.id} value={item.codeName}>
                                        {item.codeName}
                                    </option>
                                ))}
                            </select>
                        ),
                    },
                    {
                        name: "state",
                        label: "진행현황",
                        children: (
                            <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                                <option value="">진행현황을 선택하세요</option>
                                <option value="작업전">작업전</option>
                                <option value="작업중">작업중</option>
                                <option value="작업중지">작업중지</option>
                                <option value="작업완료">작업완료</option>
                            </select>
                        ),
                    },
                    {
                        name: "workDate",
                        label: "작업일자",
                        children: <FormInput type="date" />,
                    },
                ]}
            />

            <FormRowController
                control={control}
                fields={[
                    {
                        name: "startTime",
                        label: "시작시간",
                        children: <FormInput type="time" />,
                    },
                    {
                        name: "endTime",
                        label: "종료시간",
                        children: <FormInput type="time" />,
                    },
                ]}
            />
        </FormTable>
    );
}