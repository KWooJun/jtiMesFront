"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import MyModal from "@/components/ui/myModal";
import Form2 from "../../../_forms/form2";
import Form3 from "../../../_forms/form3";
import MyButton from "@/components/ui/myButton";
import { fetcher } from "@/libs/fetcher";
import { mutate } from "swr";
import { useRepairHistoryPage } from "../../../repairHistoryPageContext";
import { useAlert } from "@/hooks/useAlert";
import { repairHistorySchema, RepairHistoryType } from "../../../types";

export default function EditRepairHistoryModal() {
    const router = useRouter();
    const { selectedDetailRow, setSelectedDetailRow, selectedStoreId } = useRepairHistoryPage();
    const { showSuccess, showError, showWarning } = useAlert();
    const pendingFilesRef = useRef<Map<number, File>>(new Map());

    if (!selectedDetailRow) {
        router.back();
        return null;
    }

    const fileNameList = Array.isArray(selectedDetailRow.fileName)
        ? selectedDetailRow.fileName
        : selectedDetailRow.fileName
            ? [selectedDetailRow.fileName]
            : [];

    const fileIdList = Array.isArray(selectedDetailRow.fileId)
        ? selectedDetailRow.fileId
        : selectedDetailRow.fileId
            ? [selectedDetailRow.fileId]
            : [];

    const initialFiles = fileNameList.map((name: string, idx: number) => ({
        fileId: fileIdList[idx] || null,
        fileName: name,
    }));

    const { control, handleSubmit } = useForm<RepairHistoryType>({
        resolver: zodResolver(repairHistorySchema),
        // defaultValues
        defaultValues: {
            id: selectedDetailRow.id || 0,
            repairHistoryId: selectedDetailRow.historyId || 0,  // historyId로 변경
            repairContent: selectedDetailRow.repairContent || "",
            createdAt: selectedDetailRow.createdAt || "",
            files: initialFiles.length > 0 ? initialFiles : [],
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

        const response = await fetch("/api/delivery/repair-history-file", {
            method: "POST",
            body: formData,
        });

        if (!response.ok) throw new Error("파일 업로드 실패");
        const result = await response.json();
        return result.id;
    };

    const onSubmit = async (data: RepairHistoryType) => {
        try {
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
                repairHistoryId: data.repairHistoryId,
                repairContent: data.repairContent,
                createdAt: data.createdAt,
                fileIds: allFileIds,
                keepFileIds,
            };

            console.log("전송 데이터:", JSON.stringify(submitData, null, 2));

            const result = await fetcher.post("/api/delivery/repair-history/", submitData);
            console.log("수리이력 수정 성공:", result);

            // mutate 경로
            const freshList = await mutate(`/api/delivery/repair-history/${selectedStoreId}`);
            const freshRow = freshList?.find((item: any) => item.id === result.id);
            setSelectedDetailRow(freshRow || result);

            showSuccess("수리이력이 성공적으로 수정되었습니다");
            router.back();
        } catch (error) {
            console.error("수리이력 수정 오류:", error);
            showError(
                error instanceof Error ? error.message : "수리이력 수정에 실패했습니다."
            );
        }
    };

    const onError = (formErrors: any) => {
        const messages = Object.values(formErrors)
            .map((err: any) => err.message)
            .filter(Boolean)
            .join(", ");
        if (messages) {
            showWarning(`${messages}(을)를 확인해주세요`);
        }
    };

    return (
        <MyModal isOpen={true} onClose={handleClose} title="수리이력 수정">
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