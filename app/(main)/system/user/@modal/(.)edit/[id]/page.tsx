"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import MyModal from "@/components/ui/myModal";
import Form2 from "../../../_forms/form2";
import MyButton from "@/components/ui/myButton";
import { fetcher } from "@/libs/fetcher";
import { mutate } from "swr";
import { useUserPage } from "../../../userPageContext";
import { useAlert } from "@/hooks/useAlert";
import { useValidation } from "@/hooks/useValidation";
import { userSchema, UserType } from "../../../types";

export default function EditGroupModal() {
    const router = useRouter();
    const { selectedRow, setSelectedRow } = useUserPage();
    const { showSuccess, showError } = useAlert();
    const { validate } = useValidation();

    const { control, handleSubmit, setValue } = useForm<UserType>({
        defaultValues: {
            id: selectedRow.id || 0,
            email: selectedRow.email || "",
            userName: selectedRow.userName || "",
            socialSecurityNumber: selectedRow.socialSecurityNumber || "",
            phone: selectedRow.phone || "",
            hireDate: selectedRow.hireDate || "",
            groupId: selectedRow.groupId?.toString() || "",
            isUsed: selectedRow.isUsed ?? true,
        },
    });

    const handleClose = () => {
        router.back();
    };

    const onSubmit = async (data: UserType) => {
        try {
            const parsed = userSchema.parse(data);

            if (!validate(userSchema, parsed)) {
                return;
            }

            const result = await fetcher.post("/api/system/user/user", parsed);
            setSelectedRow(result);
            await mutate("/api/system/user/user");
            showSuccess("사용자가 성공적으로 수정되었습니다");
            router.back();
        } catch (error) {
            console.error("사용자 수정 오류:", error);
            showError(
                error instanceof Error ? error.message : "사용자 수정에 실패했습니다."
            );
        }
    };

    return (
        <MyModal isOpen={true} onClose={handleClose} title="사용자 수정">
            <form onSubmit={handleSubmit(onSubmit)}>
                <Form2 control={control} setValue={setValue} />
                <span className="flex justify-end mt-4">
                    <MyButton type="submit">저장</MyButton>
                </span>
            </form>
        </MyModal>
    );
}