"use client";

import { useForm, useWatch } from "react-hook-form";
import { useEffect, useRef } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useController } from "react-hook-form";
import {
    FormTable,
    FormRowController,
    FormInput,
} from "@/components/ui/form";
import { workReportSchema, WorkReportType } from "../types";
import { fetcher } from "@/libs/fetcher";
import { useAlert } from "@/hooks/useAlert";
import { useWorkReportPage } from "../workReportPageContext";
import { useRouter } from "next/navigation";
import useSWR, { mutate } from "swr";

export default function Form2() {
    const { showSuccess, showError } = useAlert();
    const { selectedRow } = useWorkReportPage();
    const router = useRouter();

    const { data: products, isLoading: productLoading } = useSWR('/api/master-data/product', fetcher.get);
    const { data: workTypes, isLoading: workTypeLoading } = useSWR('/api/master-data/common-code/workType', fetcher.get);
    const { data: workContents, isLoading: workContentLoading } = useSWR('/api/master-data/common-code/workContent', fetcher.get);

    const { control, handleSubmit, setValue } = useForm<WorkReportType>({
        resolver: zodResolver(workReportSchema),
        defaultValues: {
            id: selectedRow.id || 0,
            productId: selectedRow.productId || 0,
            projectId: selectedRow.projectId || "",
            workType: selectedRow.workType || "",
            productName: selectedRow.productName || "",
            workContent: selectedRow.workContent || "",
            state: selectedRow.state || "",
            workDate: selectedRow.workDate || "",
            startTime: selectedRow.startTime || "",
            endTime: selectedRow.endTime || "",
        },
    });

    const { field: workTypeField } = useController({ control, name: "workType" });
    const { field: workContentField } = useController({ control, name: "workContent" });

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

    const onSubmit = async (data: WorkReportType) => {
        try {
            const result = await fetcher.post("/api/process/work-report", data);
            console.log("작업일보 수정 성공:", result);
            showSuccess("작업일보가 성공적으로 수정되었습니다.");

            await mutate("/api/process/work-report");
            router.back();
        } catch (error) {
            console.error("작업일보 수정 오류:", error);
            showError(
                error instanceof Error ? error.message : "작업일보 수정에 실패했습니다.",
            );
        }
    };

    const onError = (formErrors: any) => {
        const messages = Object.values(formErrors)
            .map((err: any) => err.message)
            .filter(Boolean)
            .join(", ");
        if (messages) {
            showError(`${messages}(을)를 확인해주세요`);
        }
    };

    return (
        <FormTable onSubmit={handleSubmit(onSubmit, onError)}>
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