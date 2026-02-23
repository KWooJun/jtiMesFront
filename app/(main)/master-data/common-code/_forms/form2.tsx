"use client";

import { useAlert } from "@/hooks/useAlert";
import { useValidation } from "@/hooks/useValidation";
import { useCommonCodePage } from "../commonCodePageContext";
import { useParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { TreeDetailSchema, TreeDetailType } from "../types";
import { FormInput, FormRowController, FormTable } from "@/components/ui/form";
import MySelect from "@/components/ui/input/mySelect";
import { fetcher } from "@/libs/fetcher";

export default function Form2() {
    const { validate } = useValidation();
    const { showSuccess, showError } = useAlert();
    const { selectedTree, selectedRow, refreshData, closeModal } = useCommonCodePage();  // ⭐️ 추가
    const params = useParams();

    const { control, handleSubmit } = useForm<TreeDetailType>({
        defaultValues: {
            id: selectedRow?.id || 0,
            categoryId: selectedTree?.masterId || 0,
            commonGroup: selectedTree?.name || "",
            code: selectedRow?.code || "",
            codeName: selectedRow?.codeName || "",
            isActive: selectedRow?.isActive || 1,
            remark: selectedRow?.remark || "",
        },
    });

    const onSubmit = async (data: TreeDetailType) => {
        try {
            if (!validate(TreeDetailSchema, data)) {
                return;
            }
            await fetcher.post(`/api/master-data/common-code`, data);
            showSuccess("공통코드가 성공적으로 수정되었습니다.");  // ⭐️ 메시지 추가

            // ⭐️ 수정 후 처리
            refreshData();        // 테이블 새로고침
            closeModal?.();       // 모달 닫기

        } catch (error) {
            showError(
                error instanceof Error
                    ? error.message
                    : "공통코드 수정에 실패했습니다.",
            );
        }
    };

    return (
        <FormTable onSubmit={handleSubmit(onSubmit)}>
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "commonGroup",
                        label: "공통그룹",
                        children: <FormInput disabled />,
                    },
                    {
                        name: "categoryId",
                        label: "공통그룹아이디",
                        children: <FormInput disabled />,
                        inputClassName: "hidden",
                        labelClassName: "hidden",
                    },
                    {
                        name: "code",
                        label: "코드",
                        children: <FormInput />,
                    },
                    {
                        name: "codeName",
                        label: "코드명",
                        children: <FormInput />,
                    },
                ]}
            />
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "isActive",
                        label: "사용여부",
                        children: (
                            <MySelect
                                size="small"
                                options={[
                                    { label: "사용", value: 1 },
                                    { label: "미사용", value: 0 },
                                ]}
                            />
                        ),
                    },
                    {
                        name: "remark",
                        label: "비고",
                        children: <FormInput />,
                    },
                ]}
            />
        </FormTable>
    );
}