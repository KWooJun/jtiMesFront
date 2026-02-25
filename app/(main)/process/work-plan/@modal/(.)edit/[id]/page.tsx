"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import { useForm, useFieldArray } from "react-hook-form";
import MyModal from "@/components/ui/myModal";
import Form2 from "../../../_forms/form2";
import Form3 from "../../../_forms/form3";
import MyButton from "@/components/ui/myButton";
import { fetcher } from "@/libs/fetcher";
import { mutate } from "swr";
import { useWorkPlanPage } from "../../../workPlanPageContext";
import { useAlert } from "@/hooks/useAlert";
import { useValidation } from "@/hooks/useValidation";
import { workPlanSchema, WorkPlanType } from "../../../types";

export default function EditWorkPlanModal() {
    const router = useRouter();
    const { selectedRow, setSelectedRow } = useWorkPlanPage();
    const { showSuccess, showError } = useAlert();
    const { validate } = useValidation();
    const pendingFilesRef = useRef<Map<number, File>>(new Map());

    const fileNameList = Array.isArray(selectedRow.fileNameList) ? selectedRow.fileNameList : [];
    const fileIdList = Array.isArray(selectedRow.fileIdList) ? selectedRow.fileIdList : [];

    const initialFiles = fileNameList.map((name: string, idx: number) => ({
        fileId: fileIdList[idx] || null,
        fileName: name,
    }));

    const { control, handleSubmit, setValue } = useForm<WorkPlanType>({
        defaultValues: {
            id: selectedRow.id || 0,
            productId: selectedRow.productId || 0,
            projectId: selectedRow.projectId || "",
            workContent: selectedRow.workContent || "",
            managerId: selectedRow.managerId || null,
            remark: selectedRow.remark || "",
            files: initialFiles,
        },
    });

    const { fields, append, remove } = useFieldArray({
        control,
        name: "files",
    });

    const handleClose = () => {
        router.back();
    };

    const handleAddFile = () => {
        append({
            fileId: null,
            fileName: "",
        });
    };

    const handleRemoveFile = (index: number) => {
        pendingFilesRef.current.delete(index);
        remove(index);
    };

    const uploadFile = async (file: File): Promise<number> => {
        const formData = new FormData();
        formData.append("file", file);

        const response = await fetch("/api/process/work-plan-file", {
            method: "POST",
            body: formData,
        });

        if (!response.ok) throw new Error("파일 업로드 실패");
        const result = await response.json();
        return result.id;
    };

    const onSubmit = async (data: WorkPlanType) => {
        try {
            if (!validate(workPlanSchema, data)) return;

            // 1. 새 파일들 업로드하여 ID 수집
            const newFileIds: number[] = [];
            for (const [, file] of pendingFilesRef.current) {
                const id = await uploadFile(file);
                newFileIds.push(id);
            }

            // 2. 유지할 기존 파일 ID
            const keepFileIds = data.files
                ?.filter(f => f.fileId)
                .map(f => f.fileId) || [];

            // 3. 전체 파일 ID = 기존 유지 + 새로 업로드
            const allFileIds = [...keepFileIds, ...newFileIds];

            const submitData = {
                id: data.id,
                productId: data.productId,
                workContent: data.workContent,
                managerId: data.managerId,
                remark: data.remark,
                fileIds: allFileIds,
                keepFileIds,
            };

            console.log("전송 데이터:", JSON.stringify(submitData, null, 2));

            const result = await fetcher.post("/api/process/work-plan", submitData);
            console.log("작업계획 수정 성공:", result);

            const freshList = await mutate("/api/process/work-plan");
            const freshRow = freshList?.find((item: any) => item.id === result.id);
            setSelectedRow(freshRow || result);

            showSuccess("작업계획이 성공적으로 수정되었습니다");
            router.back();
        } catch (error) {
            console.error("작업계획 수정 오류:", error);
            showError(
                error instanceof Error ? error.message : "작업계획 수정에 실패했습니다."
            );
        }
    };

    return (
        <MyModal isOpen={true} onClose={handleClose} title="작업계획 수정">
            <form onSubmit={handleSubmit(onSubmit, (errors) => {
                console.log("=== 폼 검증 에러 ===", errors);
                const firstError = Object.values(errors)[0] as any;
                if (firstError?.message) showError(firstError.message);
            })}>
                <Form2 control={control} setValue={setValue} />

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
                                onClick={() => handleRemoveFile(index)}
                            >
                                삭제
                            </MyButton>
                        </div>
                        <Form3
                            control={control}
                            index={index}
                            onFileSelect={(file) => {
                                pendingFilesRef.current.set(index, file);
                            }}
                            onFileRemove={() => {
                                pendingFilesRef.current.delete(index);
                            }}
                        />
                    </div>
                ))}

                <span className="flex justify-end mt-4">
                    <MyButton type="submit">저장</MyButton>
                </span>
            </form>
        </MyModal>
    );
}