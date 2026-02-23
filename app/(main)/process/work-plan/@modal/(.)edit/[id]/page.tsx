"use client";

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

    // 기존 파일 정보 파싱
    const fileNameList = Array.isArray(selectedRow.fileNameList)
        ? selectedRow.fileNameList
        : [];
    const fileIdList = Array.isArray(selectedRow.fileIdList)
        ? selectedRow.fileIdList
        : [];

    const initialFiles = fileNameList.map((name, idx) => ({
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

    const handleRemoveFile = async (index: number) => {
        const fileId = fields[index].fileId;
        // 기존 파일이면 서버에서 삭제
        if (fileId) {
            try {
                await fetcher.delete(`/api/process/work-plan-file/${fileId}`);
                showSuccess("파일이 삭제되었습니다.");
            } catch (error) {
                console.error("파일 삭제 오류:", error);
                showError("파일 삭제에 실패했습니다.");
                return; // 삭제 실패 시 배열에서 제거하지 않음
            }
        }

        // 배열에서 제거
        remove(index);
    };

    const onSubmit = async (data: WorkPlanType) => {
        try {
            if (!validate(workPlanSchema, data)) {
                return;
            }

            const fileIds = data.files
                ?.filter(file => file.fileId)
                .map(file => file.fileId) || [];

            const submitData = {
                ...data,
                fileIds,
                files: undefined,
            };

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
            <form onSubmit={handleSubmit(onSubmit)}>
                <Form2 control={control} setValue={setValue}/>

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
                        <Form3 control={control} index={index} />
                    </div>
                ))}

                <span className="flex justify-end mt-4">
                    <MyButton type="submit">저장</MyButton>
                </span>
            </form>
        </MyModal>
    );
}