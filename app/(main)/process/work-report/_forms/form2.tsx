"use client";

import { useForm } from "react-hook-form";
import {
    FormTable,
    FormRowController,
    FormInput,
} from "@/components/ui/form";
import { workReportSchema, WorkReportType } from "../types";
import { useValidation } from "@/hooks/useValidation";
import { fetcher } from "@/libs/fetcher";
import { useAlert } from "@/hooks/useAlert";
import { useWorkReportPage } from "../workReportPageContext";
import { useRouter } from "next/navigation";
import {mutate} from "swr";

export default function Form2() {
    const { validate } = useValidation();
    const { showSuccess, showError } = useAlert();
    const { selectedRow } = useWorkReportPage();
    const router = useRouter();

    const { control, handleSubmit } = useForm<WorkReportType>({
        defaultValues: {
            id: selectedRow.id || 0,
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

    const onSubmit = async (data: WorkReportType) => {
        try {
            if (!validate(workReportSchema, data)) {
                return;
            }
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

    return (
        <FormTable onSubmit={handleSubmit(onSubmit)}>
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "projectId",
                        label: "프로젝트 ID",
                        children: <FormInput />,
                    },
                    {
                        name: "productName",
                        label: "제품명",
                        children: <FormInput />,
                    },
                    {
                        name: "workType",
                        label: "작업유형",
                        children: <FormInput />,
                    },
                ]}
            />

            <FormRowController
                control={control}
                fields={[
                    {
                        name: "workContent",
                        label: "작업내용",
                        children: <FormInput />,
                    },
                    {
                        name: "state",
                        label: "진행현황",
                        children: (
                            <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                                <option value=""></option>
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