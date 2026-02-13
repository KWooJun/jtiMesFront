"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import MyModal from "@/components/ui/myModal";
import Form2 from "../../../_forms/form2";
import MyButton from "@/components/ui/myButton";
import { fetcher } from "@/libs/fetcher";
import { mutate } from "swr";
import { useGroupPage } from "../../../groupPageContext";
import { useAlert } from "@/hooks/useAlert";
import { useValidation } from "@/hooks/useValidation";
import { groupSchema, GroupType } from "../../../types";

export default function EditGroupModal() {
    const router = useRouter();
    const { selectedRow, setSelectedRow } = useGroupPage();
    const { showSuccess, showError } = useAlert();
    const { validate } = useValidation();

    const { control, handleSubmit, setValue } = useForm<GroupType>({
        defaultValues: {
            id: selectedRow.id || 0,
            groupName: selectedRow.groupName || "",
            isUsed: selectedRow.isUsed ?? true,
        },
    });

    const handleClose = () => {
        router.back();
    };

    const onSubmit = async (data: GroupType) => {
        try {
            const parsed = groupSchema.parse(data);

            if (!validate(groupSchema, parsed)) {
                return;
            }

            const result = await fetcher.post("/api/system/group", parsed);
            setSelectedRow(result);
            await mutate("/api/system/group");
            showSuccess("그룹이 성공적으로 수정되었습니다");
            router.back();
        } catch (error) {
            console.error("그룹 수정 오류:", error);
            showError(
                error instanceof Error ? error.message : "그룹 수정에 실패했습니다."
            );
        }
    };

    return (
        <MyModal isOpen={true} onClose={handleClose} title="그룹 수정">
            <form onSubmit={handleSubmit(onSubmit)}>
                <Form2 control={control} setValue={setValue} />
                <span className="flex justify-end mt-4">
                    <MyButton type="submit">저장</MyButton>
                </span>
            </form>
        </MyModal>
    );
}