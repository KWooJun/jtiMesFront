"use client";

import { useRouter } from "next/navigation";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import MyModal from "@/components/ui/myModal";
import Form2 from "../../../_forms/form2";
import Form3 from "../../../_forms/form3";
import MyButton from "@/components/ui/myButton";
import { fetcher } from "@/libs/fetcher";
import { mutate } from "swr";
import { useSopPage } from "../../../sopPageContext";
import { useAlert } from "@/hooks/useAlert";
import { sopSchema, SopType } from "../../../types";

export default function EditSopModal() {
    const router = useRouter();
    const { selectedRow, setSelectedRow } = useSopPage();
    const { showSuccess, showError } = useAlert();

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

    const { control, handleSubmit, getValues } = useForm<SopType>({
        resolver: zodResolver(sopSchema),
        defaultValues: {
            id: selectedRow.id || 0,
            workName: selectedRow.workName || "",
            workContent: selectedRow.workContent || "",
            version: selectedRow.version || "",
            revisionDate: selectedRow.revisionDate || "",
            status: selectedRow.status || "",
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
        const currentFiles = getValues("files") || [];
        const fileId = currentFiles[index]?.fileId;
        if (fileId) {
            try {
                await fetcher.delete(`/api/process/sop-file/${fileId}`);
                showSuccess("파일이 삭제되었습니다.");
            } catch (error) {
                console.error("파일 삭제 오류:", error);
                showError("파일 삭제에 실패했습니다.");
                return;
            }
        }
        remove(index);
    };

    const onSubmit = async (data: SopType) => {
        try {
            const currentFiles = getValues("files") || [];
            const validFileIds = currentFiles
                .map((file: any) => file.fileId)
                .filter(Boolean);

            const submitData = {
                ...data,
                fileIds: validFileIds,
                files: undefined,
            };

            console.log("submitData:", submitData);

            const result = await fetcher.post("/api/process/sop", submitData);
            console.log("표준운영절차 수정 성공:", result);

            const freshList = await mutate("/api/process/sop");
            const freshRow = freshList?.find((item: any) => item.id === result.id);
            setSelectedRow(freshRow || result);

            showSuccess("표준운영절차가 성공적으로 수정되었습니다");
            router.back();
        } catch (error) {
            console.error("표준운영절차 수정 오류:", error);
            showError(
                error instanceof Error ? error.message : "표준운영절차 수정에 실패했습니다."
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
        <MyModal isOpen={true} onClose={handleClose} title="표준운영절차 수정">
            <form onSubmit={handleSubmit(onSubmit, onError)}>
                <Form2 control={control} />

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