"use client";

import { useRouter, useParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import MyModal from "@/components/ui/myModal";
import Form from "../../../_forms/form2";
import MyButton from "@/components/ui/myButton";
import { fetcher } from "@/libs/fetcher";
import { mutate } from "swr";
import { useProcessInfoPage } from "../../../processInfoPageContext";
import { useAlert } from "@/hooks/useAlert";
import { useValidation } from "@/hooks/useValidation";
import { processDetailSchema, ProcessDetailType } from "../../../types";

export default function EditProcessInfoModal() {
    const router = useRouter();
    const params = useParams();
    const { selectedProductId, selectedDetailRow, setSelectedDetailRow } = useProcessInfoPage();
    const { showSuccess, showError } = useAlert();
    const { validate } = useValidation();

    const { control, handleSubmit, reset } = useForm<ProcessDetailType>({
        defaultValues: {
            id: 0,
            process: "",
            status: "",
            workDate: "",
        },
    });

    useEffect(() => {
        if (selectedDetailRow?.id) {
            console.log("전체 데이터:", JSON.stringify(selectedDetailRow, null, 2));
            reset({
                id: selectedDetailRow.id,
                process: selectedDetailRow.process || "",
                status: selectedDetailRow.status || "",
                workDate: selectedDetailRow.workDate?.slice(0, 10) || "",
            });
        }
    }, [selectedDetailRow, reset]);

    const handleClose = () => {
        router.back();
    };

    const onSubmit = async (data: ProcessDetailType) => {
        try {
            if (!validate(processDetailSchema, data)) {
                return;
            }

            const submitData = {
                id: data.id,
                productId: selectedProductId,
                process: data.process,
                status: data.status,
                workDate: data.workDate,
            };

            const result = await fetcher.post(
                `/api/pop/process-info`,
                submitData
            );
            console.log("작업 수정 성공:", result);
            setSelectedDetailRow(result);

            await mutate(`/api/pop/process-info/${selectedProductId}`);
            await mutate("/api/pop/process-info");
            showSuccess("작업이 성공적으로 수정되었습니다");
            router.back();
        } catch (error) {
            console.error("작업 수정 오류:", error);
            showError(
                error instanceof Error ? error.message : "작업 수정에 실패했습니다."
            );
        }
    };

    return (
        <MyModal isOpen={true} onClose={handleClose} title="공정별 정보수정" className="!w-96">
            <form onSubmit={handleSubmit(onSubmit)}>
                <Form control={control} />
                <span className="flex justify-end mt-4 gap-2">
                    <MyButton type="submit">저장</MyButton>
                    <MyButton variant="danger" type="button" onClick={handleClose}>취소</MyButton>
                </span>
            </form>
        </MyModal>
    );
}