"use client";

import { useForm, Controller } from "react-hook-form";
import {
    FormTable,
    FormRowController,
    FormInput,
    FormNumberInput,
} from "@/components/ui/form";
import MySelect from "@/components/ui/input/mySelect";
import { productSchema, ProductType } from "../types";
import { useValidation } from "@/hooks/useValidation";
import { fetcher } from "@/libs/fetcher";
import { useAlert } from "@/hooks/useAlert";
import { useProductPage } from "../productPageContext";
import useSWR from "swr";

export default function Form2() {
    const { validate } = useValidation();
    const { showSuccess, showError } = useAlert();
    const { selectedRow, refreshData, closeModal } = useProductPage();

    // ⭐️ 업체명 목록 조회
    const { data: customerNames, isLoading: isLoadingCustomers } = useSWR<string[]>(
        "/api/master-data/product/customer-name",
        fetcher.get
    );

    const { control, handleSubmit } = useForm<ProductType>({
        defaultValues: {
            id: selectedRow?.id || 0,
            productName: selectedRow?.productName || "",
            customerName: selectedRow?.customerName || "",
            departmentName: selectedRow?.departmentName || "",
            manufacturingCompany: selectedRow?.manufacturingCompany || "",
            manufacturingDate: selectedRow?.manufacturingDate || 0,
            serialNumber: selectedRow?.serialNumber || "",
            ratedCapacity: selectedRow?.ratedCapacity || 0,
            ratedVoltage: selectedRow?.ratedVoltage || 0,
            ratedBattle: selectedRow?.ratedBattle || 0,
            insulationGrade: selectedRow?.insulationGrade || "",
        },
    });

    const onSubmit = async (data: ProductType) => {
        try {
            if (!validate(productSchema, data)) {
                return;
            }
            await fetcher.post("/api/master-data/product", data);
            showSuccess("제품이 성공적으로 수정되었습니다.");
            refreshData();
            closeModal?.();
        } catch (error) {
            console.error("제품 수정 오류:", error);
            showError(
                error instanceof Error ? error.message : "제품 수정에 실패했습니다.",
            );
        }
    };

    return (
        <FormTable onSubmit={handleSubmit(onSubmit)}>
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "customerName",
                        label: "업체명",
                        children: (
                            <Controller
                                name="customerName"
                                control={control}
                                render={({ field }) => (
                                    <MySelect
                                        {...field}
                                        size="small"
                                        disabled={isLoadingCustomers}
                                        options={[
                                            {
                                                label: isLoadingCustomers ? "로딩중..." : "업체명을 선택하세요",
                                                value: ""
                                            },
                                            ...(customerNames || []).map((name) => ({
                                                label: name,
                                                value: name,
                                            })),
                                        ]}
                                    />
                                )}
                            />
                        ),
                    },
                    {
                        name: "departmentName",
                        label: "부서명",
                        children: <FormInput />,
                    },
                ]}
            />
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "productName",
                        label: "제품명",
                        children: <FormInput />,
                    },
                    {
                        name: "manufacturingCompany",
                        label: "제조사",
                        children: <FormInput />,
                    },
                    {
                        name: "manufacturingDate",
                        label: "제조연도",
                        children: (
                            <Controller
                                name="manufacturingDate"
                                control={control}
                                render={({ field }) => (
                                    <MySelect
                                        {...field}
                                        size="small"
                                        options={[
                                            { label: "제조연도 선택", value: 0 },
                                            ...Array.from(
                                                { length: new Date().getFullYear() - 1990 + 1 },
                                                (_, i) => {
                                                    const year = 1990 + i;
                                                    return { label: String(year), value: year };
                                                },
                                            ),
                                        ]}
                                    />
                                )}
                            />
                        ),
                    },
                    {
                        name: "serialNumber",
                        label: "일련번호",
                        children: <FormInput />,
                    },
                ]}
            />
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "ratedVoltage",
                        label: "정격전압 [V]",
                        children: <FormNumberInput maxDigits={4} />,
                    },
                    {
                        name: "ratedBattle",
                        label: "정격전류 [A]",
                        children: <FormNumberInput maxDigits={2} />,
                    },
                    {
                        name: "ratedCapacity",
                        label: "정격용량 [kVA]",
                        children: <FormNumberInput maxDigits={3} />,
                    },
                    {
                        name: "insulationGrade",
                        label: "절연등급",
                        children: (
                            <Controller
                                name="insulationGrade"
                                control={control}
                                render={({ field }) => (
                                    <MySelect
                                        {...field}
                                        size="small"
                                        options={[
                                            { label: "절연등급 선택", value: "" },
                                            { label: "Y", value: "Y" },
                                            { label: "A", value: "A" },
                                            { label: "E", value: "E" },
                                            { label: "B", value: "B" },
                                            { label: "F", value: "F" },
                                            { label: "H", value: "H" },
                                            { label: "C", value: "C" },
                                        ]}
                                    />
                                )}
                            />
                        ),
                    },
                ]}
            />
        </FormTable>
    );
}