"use client";

import { FormInput, FormRowController, FormTable } from "@/components/ui/form";
import { useAlert } from "@/hooks/useAlert";
import { useValidation } from "@/hooks/useValidation";
import { useForm } from "react-hook-form";
import { MaterialSchema, MaterialType } from "../types";
import { fetcher } from "@/libs/fetcher";
import { usePage } from "../context";
import useSWR from "swr";
import { useEffect } from "react";

export default function Form2() {
    const { validate } = useValidation();
    const { showSuccess, showError } = useAlert();
    const { selectedRow, refreshData, closeModal } = usePage();

    // ⭐️ 기존 자재 목록 가져오기 (중복 체크용)
    const { data: materials } = useSWR<MaterialType[]>(
        "/api/inventory/materials",
        fetcher.get
    );

    const { control, handleSubmit, watch, reset } = useForm<MaterialType>({
        defaultValues: {
            id: 0,
            materialName: "",
            materialDivision: "",
            standard: "",
            manufacturingCompany: "",
            unit: "",
        },
    });

    // ⭐️ selectedRow가 변경될 때 폼 데이터 리셋
    useEffect(() => {
        if (selectedRow) {
            console.log('selectedRow:', selectedRow);
            console.log('materialName:', selectedRow.materialName);
            reset({
                id: selectedRow.id || 0,
                materialName: selectedRow.materialName || "",
                materialDivision: selectedRow.materialDivision || "",
                standard: selectedRow.standard || "",
                manufacturingCompany: selectedRow.manufacturingCompany || "",
                unit: selectedRow.unit || "",
            });
        }
    }, [selectedRow, reset]);

    // ⭐️ 실시간 중복 체크 (자기 자신은 제외) - undefined 처리
    const materialName = watch("materialName");
    const standard = watch("standard");

    const isDuplicate = materials?.some(
        (item) =>
            item.id !== selectedRow?.id &&
            item.materialName?.trim() === materialName?.trim() &&
            item.standard?.trim() === standard?.trim()
    );

    const onSubmit = async (data: MaterialType) => {
        try {
            // ⭐️ 제출 전 중복 체크 (자기 자신 제외) - undefined 처리
            const exists = materials?.some(
                (item) =>
                    item.id !== selectedRow?.id &&
                    item.materialName?.trim() === data.materialName?.trim() &&
                    item.standard?.trim() === data.standard?.trim()
            );

            if (exists) {
                showError("동일한 자재명과 규격이 이미 존재합니다.");
                return;
            }

            if (!validate(MaterialSchema, data)) return;
            await fetcher.post('/api/inventory/materials', data);

            showSuccess("자재품목이 성공적으로 수정되었습니다.");
            refreshData();
            closeModal?.();

        } catch (error) {
            showError(
                error instanceof Error
                    ? error.message
                    : "자재품목 수정에 실패했습니다.",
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
                        children: <FormInput />,  // ⭐️ 단순하게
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

            {/* ⭐️ 중복 경고를 별도 행으로 */}
            {isDuplicate && materialName && standard && (
                <tr>
                    <td colSpan={6} className="p-2 bg-red-50">
                        <p className="text-red-500 text-sm">
                            ⚠️ 동일한 자재명과 규격이 이미 존재합니다.
                        </p>
                    </td>
                </tr>
            )}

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