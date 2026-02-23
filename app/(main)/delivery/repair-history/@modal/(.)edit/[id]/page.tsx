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
import { useRepairHistoryPage } from "../../../repairHistoryPageContext";
import { useAlert } from "@/hooks/useAlert";
import { repairHistorySchema, RepairHistoryType } from "../../../types";

export default function EditRepairHistoryModal() {
    const router = useRouter();
    const { selectedDetailRow, setSelectedDetailRow, selectedStoreId } = useRepairHistoryPage();
    const { showSuccess, showError } = useAlert();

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

    const initialFiles = fileNameList.map((name, idx) => ({
        fileId: fileIdList[idx] || undefined,
        fileName: name,
    }));

    const { control, handleSubmit } = useForm<RepairHistoryType>({
        resolver: zodResolver(repairHistorySchema),
        defaultValues: {
            id: selectedDetailRow.id || 0,
            repairHistoryId: selectedDetailRow.repairHistoryId || 0,
            repairContent: selectedDetailRow.repairContent || "",
            createdAt: selectedDetailRow.createdAt || "",
            files: initialFiles.length > 0 ? initialFiles : [{ fileId: undefined, fileName: "" }],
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
            fileId: undefined,
            fileName: "",
        });
    };

    const handleRemoveFile = async (index: number) => {
        const fileId = fields[index].fileId;
        if (fileId) {
            try {
                await fetcher.delete(`/api/delivery/repair-history-file/${fileId}`);
                showSuccess("파일이 삭제되었습니다.");
            } catch (error) {
                console.error("파일 삭제 오류:", error);
                showError("파일 삭제에 실패했습니다.");
                return;
            }
        }
        remove(index);
    };

    const onSubmit = async (data: RepairHistoryType) => {
        try {
            const validFiles = data.files?.filter((file) => file.fileId) || [];

            const submitData = {
                ...data,
                fileIds: validFiles.map((file) => file.fileId),
                files: undefined,
            };

            const result = await fetcher.post(`/api/delivery/repair-history/`, submitData);
            console.log("수리이력 수정 성공:", result);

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
            showError(`${messages}(을)를 확인해주세요`);
        }
    };

    console.log("selectedDetailRow:", selectedDetailRow);
    console.log("repairHistoryId:", selectedDetailRow.repairHistoryId);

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