"use client";

import { useForm } from "react-hook-form";
import { FormTable, FormRowController, FormInput } from "@/components/ui/form";
import { RemarkSchema, RemarkType } from "../types";
import { useValidation } from "@/hooks/useValidation";
import { fetcher } from "@/libs/fetcher";
import { useAlert } from "@/hooks/useAlert";
import { useInoutPage } from "../context";

export default function Form1() {
    const { validate } = useValidation();
    const { showSuccess, showError } = useAlert();
    const { selectedRow, setSelectedRow, refreshData, closeModal } = useInoutPage();

    const { control, handleSubmit, reset } = useForm<RemarkType>({
        defaultValues: {
            id: selectedRow?.id || 0,
            remark: "",
        },
    });

    const onSubmit = async (data: RemarkType) => {
        try {
            if (!selectedRow?.id) {
                showError("내역을 먼저 선택해주세요.");
                return;
            }

            const payload = {
                id: selectedRow.id,
                remark: data.remark,
            };

            if (!validate(RemarkSchema, payload)) return;

            await fetcher.put("/api/inventory/inout/remark", payload);

            showSuccess("비고가 성공적으로 등록되었습니다.");
            // selectedRow의 remark도 갱신
            setSelectedRow({ ...selectedRow, remark: data.remark });
            reset();
            refreshData();
            closeModal?.();
        } catch (error) {
            console.error("등록 오류:", error);
            showError(
                error instanceof Error
                    ? error.message
                    : "비고 등록에 실패했습니다."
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