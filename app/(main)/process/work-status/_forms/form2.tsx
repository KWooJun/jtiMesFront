
"use client";

import { useForm } from "react-hook-form";
import {
    FormTable,
    FormRowController,
    FormInput,
} from "@/components/ui/form";
import { workStatusSchema, WorkStatusType } from "../types";
import { useValidation } from "@/hooks/useValidation";
import { fetcher } from "@/libs/fetcher";
import { useAlert } from "@/hooks/useAlert";
import { useWorkStatusPage } from "../workStatusPageContext";
import { useRouter } from "next/navigation";
import { mutate } from "swr";
import { useEffect } from "react";

export default function Form2() {
    const { validate } = useValidation();
    const { showSuccess, showError } = useAlert();
    const { selectedDetailRow, selectedStoreId } = useWorkStatusPage(); // selectedDetailRow 사용
    const router = useRouter();

    const { control, handleSubmit, reset } = useForm<WorkStatusType>({
        defaultValues: {
            id: 0,
            storeId: 0,
            process: "",
            status: "",
            workDate: "",
            remark: "",
        },
    });

    // selectedDetailRow가 변경될 때마다 폼 값을 업데이트
    useEffect(() => {
        if (selectedDetailRow && Object.keys(selectedDetailRow).length > 0) {
            console.log("폼 리셋 with selectedDetailRow:", selectedDetailRow);
            reset({
                id: selectedDetailRow.id || 0,
                process: selectedDetailRow.process || "",
                status: selectedDetailRow.status || "",
                workDate: selectedDetailRow.workDate || "",
                remark: selectedDetailRow.remark || "",
            });
        }
    }, [selectedDetailRow, reset]);

    const onSubmit = async (data: WorkStatusType) => {
        try {
            if (!validate(workStatusSchema, data)) {
                return;
            }

            // managerName 제외하고 서버로 전송
            const submitData = {
                id: data.id,
                process: data.process,
                status: data.status,
                workDate: data.workDate,
                remark: data.remark,
            };

            console.log("제출 데이터:", submitData);
            const result = await fetcher.post("/api/process/work-status", submitData);
            console.log("작업현황 수정 성공:", result);
            showSuccess("작업현황이 성공적으로 수정되었습니다.");

            // Table2 데이터 새로고침
            if (selectedStoreId) {
                await mutate(`/api/process/work-status/${selectedStoreId}`);
            }
            // Table1 데이터도 새로고침
            await mutate("/api/process/work-status");

            router.back();
        } catch (error) {
            console.error("작업현황 수정 오류:", error);
            showError(
                error instanceof Error ? error.message : "작업현황 수정에 실패했습니다.",
            );
        }
    };

    return (
        <FormTable onSubmit={handleSubmit(onSubmit)}>
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "process",
                        label: "공정",
                        children: <FormInput />,
                    },
                    {
                        name: "status",
                        label: "진행현황",
                        children: <FormInput />,
                    },
                    {
                        name: "workDate",
                        label: "작업일자",
                        children: <FormInput type="date" />,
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