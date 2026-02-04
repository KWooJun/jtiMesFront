"use client";

import { useForm, useFieldArray } from "react-hook-form";
import { FormTable } from "@/components/ui/form";
import { fetcher } from "@/libs/fetcher";
import { useAlert } from "@/hooks/useAlert";
import { useWorkPlanPage } from "../workPlanPageContext";
import { useRouter } from "next/navigation";
import { mutate } from "swr";
import Form from "./form1";
import Form3 from "./form3";
import MyButton from "@/components/ui/myButton";
import { useEffect } from "react";

export default function Form2() {
    const { showSuccess, showError } = useAlert();
    const { selectedRow } = useWorkPlanPage();
    const router = useRouter();

    console.log("Form2에서 받은 selectedRow:", selectedRow); // 디버깅용 로그

    const { control, handleSubmit, reset } = useForm({
        defaultValues: {
            id: 0,
            projectId: "",
            productName: "",
            workContent: "",
            managerId: "",
            remark: "",
            files: [{ fileId: null, fileName: "" }],
        },
    });

    const { fields, append, remove } = useFieldArray({
        control,
        name: "files",
    });

    // selectedRow가 변경될 때마다 폼 값을 업데이트
    useEffect(() => {
        if (selectedRow && Object.keys(selectedRow).length > 0) {
            console.log("폼 리셋 with:", selectedRow);
            reset({
                id: selectedRow.id || 0,
                projectId: selectedRow.projectId || "",
                productName: selectedRow.productName || "",
                workContent: selectedRow.workContent || "",
                managerId: selectedRow.managerId || "",
                remark: selectedRow.remark || "",
                files: selectedRow.files && selectedRow.files.length > 0
                    ? selectedRow.files
                    : [{ fileId: null, fileName: "" }],
            });
        }
    }, [selectedRow, reset]);

    const handleAddFile = () => {
        append({
            fileId: null,
            fileName: "",
        });
    };

    const onSubmit = async (data: any) => {
        try {
            const fileIds = data.files
                .filter((file: any) => file.fileId !== null)
                .map((file: any) => file.fileId);

            const submitData = {
                id: data.id,
                projectId: data.projectId,
                productName: data.productName,
                workContent: data.workContent,
                managerId: data.managerId,
                remark: data.remark,
                fileIds: fileIds.length > 0 ? fileIds : undefined,
            };

            console.log("제출 데이터:", submitData);

            const result = await fetcher.post("/api/process/work-plan", submitData);
            console.log("작업계획 수정 성공:", result);
            showSuccess("작업계획이 성공적으로 수정되었습니다.");

            await mutate("/api/process/work-plan");
            router.back();
        } catch (error) {
            console.error("작업계획 수정 오류:", error);
            showError(
                error instanceof Error ? error.message : "작업계획 수정에 실패했습니다.",
            );
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <Form control={control} />

            <div className="flex justify-between mt-4 border-t border-gray-300 pt-2">
                <span className="text-sm font-semibold">파일 정보</span>
                <MyButton type="button" variant="success" onClick={handleAddFile}>
                    추가
                </MyButton>
            </div>

            {fields.map((field, index) => (
                <div key={field.id} className="relative mt-4">
                    <div className="flex justify-end items-center mb-2">
                        <MyButton
                            type="button"
                            variant="danger"
                            onClick={() => remove(index)}
                        >
                            삭제
                        </MyButton>
                    </div>
                    <Form3 control={control} index={index} />
                </div>
            ))}

            <span className="flex justify-end mt-4">
                <MyButton type="submit">저장</MyButton>
            </span>
        </form>
    );
}