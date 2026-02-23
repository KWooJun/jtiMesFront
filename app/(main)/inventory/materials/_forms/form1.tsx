"use client";

import { FormInput, FormRowController, FormTable } from "@/components/ui/form";
import { useAlert } from "@/hooks/useAlert";
import { useValidation } from "@/hooks/useValidation";
import { useForm } from "react-hook-form";
import { MaterialSchema, MaterialType } from "../types";
import { fetcher } from "@/libs/fetcher";
import { usePage } from "@/app/(main)/inventory/materials/context";
import useSWR from "swr";

export default function Form1() {
    const { validate } = useValidation();
    const { showSuccess, showError } = useAlert();
    const { refreshData, closeModal } = usePage();

    // ⭐️ 기존 자재 목록 가져오기 (중복 체크용)
    const { data: materials } = useSWR<MaterialType[]>(
        "/api/inventory/materials",
        fetcher.get
    );

    const { control, handleSubmit, reset, watch } = useForm<MaterialType>({
        defaultValues: {
            materialName: "",
            materialDivision: "",
            standard: "",
            manufacturingCompany: "",
            unit: "",
        },
    });

    // ⭐️ 실시간 중복 체크
    const materialName = watch("materialName");
    const standard = watch("standard");

    const isDuplicate = materials?.some(
        (item) =>
            item.materialName?.trim() === materialName?.trim() &&
            item.standard?.trim() === standard?.trim()  // ⭐️ optional chaining
    );

    const onSubmit = async (data: MaterialType) => {
        try {
            // ⭐️ 제출 전 중복 체크 - undefined 처리
            const exists = materials?.some(
                (item) =>
                    item.materialName?.trim() === data.materialName?.trim() &&
                    item.standard?.trim() === data.standard?.trim()  // ⭐️ optional chaining
            );

            if (exists) {
                showError("동일한 자재명과 규격이 이미 존재합니다.");
                return;
            }

            if (!validate(MaterialSchema, data)) return;
            await fetcher.post("/api/inventory/materials", data);

            showSuccess("자재품목이 성공적으로 등록되었습니다.");
            reset();
            refreshData();
            closeModal?.();

        } catch (error) {
            showError(
                error instanceof Error
                    ? error.message
                    : "자재품목 등록에 실패했습니다.",
            );
        }
    };

    return (
        <FormTable onSubmit={handleSubmit(onSubmit)}>
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "materialName",
                        label: "자재명",
                        children: (
                            <div>
                                <FormInput />
                                {/* ⭐️ 중복 경고 메시지 */}
                                {isDuplicate && materialName && standard && (
                                    <p className="text-red-500 text-sm mt-1">
                                        ⚠️ 동일한 자재명과 규격이 이미 존재합니다.
                                    </p>
                                )}
                            </div>
                        )
                    },
                    {
                        name: "materialDivision",
                        label: "자재구분",
                        children: <FormInput />,
                    },
                    {
                        name: "manufacturingCompany",
                        label: "제조/구매 업체명",
                        children: <FormInput />,
                    },
                ]}
            />
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "standard",
                        label: "규격/사양",
                        children: <FormInput />
                    },
                    {
                        name: "unit",
                        label: "단위",
                        children: <FormInput />,
                    },
                ]}
            />
        </FormTable>
    );
}