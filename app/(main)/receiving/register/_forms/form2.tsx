"use client";

import {
    FormInput,
    FormNumberInput,
    FormRowController,
    FormTable,
} from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ReceivingSchema, ReceivingType } from "../types";
import "@/libs/date";
import { fetcher } from "@/libs/fetcher";
import { useAlert } from "@/hooks/useAlert";
import FormDateInput from "@/components/ui/form/FormDateInput";
import { usePage } from "../context";
import { FormAutocomplete } from "./FormAutocomplete";
import { FormSelect } from "./FormSelect";
import { useRouter } from "next/navigation";

const STORE_DIVISION_OPTIONS = [
    { value: "신규입고", label: "신규입고" },
    { value: "재입고", label: "재입고" },
    { value: "A/S", label: "A/S" },
    { value: "신규제작", label: "신규제작" },
];

export default function Form2() {
    const { showSuccess, showError } = useAlert();
    const { selectedRow, setSelectedRow, refreshData, refreshCharts } = usePage(); // ⭐️ refreshCharts 추가
    const router = useRouter();

    const { control, handleSubmit } = useForm<ReceivingType>({
        resolver: zodResolver(ReceivingSchema),
        defaultValues: {
            id: selectedRow?.id,
            productId: selectedRow?.productId || 0,
            storeDate: selectedRow?.storeDate || "",
            expectedDeliveryDate: selectedRow?.expectedDeliveryDate || "",
            stockingReason: selectedRow?.stockingReason || "",
            storeDivision: selectedRow?.storeDivision || "",
            testDate: selectedRow?.testDate || "",
            remark: selectedRow?.remark || "",
        },
    });

    const onSubmit = async (data: ReceivingType) => {
        try {
            if (!data.id || data.id === 0) {
                showError("수정할 항목을 선택해주세요.");
                return;
            }

            if (!data.productId || data.productId === 0) {
                showError("제품명을 선택해주세요");
                return;
            }

            const submitData = {
                id: Number(data.id),
                productId: Number(data.productId),
                storeDate: data.storeDate,
                expectedDeliveryDate: data.expectedDeliveryDate,
                stockingReason: data.stockingReason,
                storeDivision: data.storeDivision,
                testDate: data.testDate,
                remark: data.remark || "",
            };

            await fetcher.post(`/api/receiving/register`, submitData);
            showSuccess("입고정보가 성공적으로 수정되었습니다.");
            setSelectedRow(null);
            refreshData(); // 테이블 새로고침
            refreshCharts(); // ⭐️ 차트 새로고침
            router.back();
        } catch (error) {
            console.error("수정 에러:", error);
            showError(
                error instanceof Error
                    ? error.message
                    : "입고정보 수정에 실패했습니다.",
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
                        name: "productId",
                        label: "제품명",
                        children: (
                            <FormAutocomplete
                                apiUrl="/api/receiving/register/product-names"
                                placeholder="제품명 검색..."
                            />
                        ),
                    },
                    {
                        name: "storeDate",
                        label: "입고일",
                        children: <FormDateInput />,
                    },
                    {
                        name: "expectedDeliveryDate",
                        label: "납품예정일",
                        children: <FormDateInput />,
                    },
                ]}
            />
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "stockingReason",
                        label: "입고 사유",
                        children: <FormInput />,
                    },
                    {
                        name: "storeDivision",
                        label: "입고분류",
                        children: (
                            <FormSelect
                                options={STORE_DIVISION_OPTIONS}
                                placeholder="입고분류 선택"
                            />
                        ),
                    },
                    {
                        name: "testDate",
                        label: "검사일",
                        children: <FormDateInput />,
                    },
                ]}
            />
            <FormRowController
                control={control}
                fields={[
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