"use client";

import { useForm } from "react-hook-form";
import { FormTable, FormRowController, FormInput } from "@/components/ui/form";
import { RemarkSchema, RemarkType } from "../types";
import { useValidation } from "@/hooks/useValidation";
import { fetcher } from "@/libs/fetcher";
import { useAlert } from "@/hooks/useAlert";
import { useInoutPage } from "../context";

export default function Form2() {
    const { validate } = useValidation();
    const { showSuccess, showError } = useAlert();
    const { selectedRow, refreshData, closeModal } = useInoutPage();

    console.log("selectedRow:", JSON.stringify(selectedRow, null, 2));
    console.log("remark:", selectedRow?.remark);

    const { control, handleSubmit } = useForm<RemarkType>({
        defaultValues: {
            id: selectedRow?.id || 0,
            remark: selectedRow?.remark || "",
        },
    });

    const onSubmit = async (data: RemarkType) => {
        try {
            if (!selectedRow?.id) {
                showError("수정할 내역을 선택하세요.");
                return;
            }

            const payload = {
                id: selectedRow.id,
                remark: data.remark,
            };

            if (!validate(RemarkSchema, payload)) return;

            await fetcher.put("/api/inventory/inout/remark", payload);

            showSuccess("비고가 성공적으로 수정되었습니다.");
            refreshData();
            closeModal?.();
        } catch (error) {
            showError(
                error instanceof Error
                    ? error.message
                    : "비고 수정에 실패했습니다."
            );
        }
    };

    return (
        <FormTable onSubmit={handleSubmit(onSubmit)}>
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "remark",
                        label: "비고",
                        children: <FormInput placeholder="비고를 입력하세요" />
                    },
                ]}
            />
        </FormTable>
    );
}