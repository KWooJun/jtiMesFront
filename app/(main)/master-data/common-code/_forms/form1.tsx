"use client";

import { FormInput, FormRowController, FormTable } from "@/components/ui/form";
import MySelect from "@/components/ui/input/mySelect";
import { useForm } from "react-hook-form";
import { TreeDetailSchema, TreeDetailType } from "../types";
import { useValidation } from "@/hooks/useValidation";
import { useAlert } from "@/hooks/useAlert";
import { fetcher } from "@/libs/fetcher";
import { useParams } from "next/navigation";
import { useCommonCodePage } from "../commonCodePageContext";

export default function Form1() {
    const { validate } = useValidation();
    const { showSuccess, showError } = useAlert();
    const { selectedTree, refreshData, closeModal } = useCommonCodePage();  // ⭐️ 추가
    const params = useParams();

    const { control, handleSubmit, reset } = useForm<TreeDetailType>({  // ⭐️ reset 추가
        defaultValues: {
            categoryId: selectedTree.masterId || 0,
            commonGroup: selectedTree.name || "",
            code: "",
            codeName: "",
            isActive: 1,
            remark: "",
        },
    });

    const onSubmit = async (data: TreeDetailType) => {
        try {
            if (!validate(TreeDetailSchema, data)) {
                return;
            }
            await fetcher.post(
                `/api/master-data/common-code?categoryId=${params.categoryId}`,  // ⭐️ params 수정
                data,
            );
            showSuccess("공통코드가 성공적으로 등록되었습니다.");

            // ⭐️ 등록 후 처리
            reset();              // 폼 초기화
            refreshData();        // 테이블 새로고침
            closeModal?.();       // 모달 닫기

        } catch (error) {
            showError(
                error instanceof Error
                    ? error.message
                    : "공통코드 등록에 실패했습니다.",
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