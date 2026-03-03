"use client";

import { useForm, Controller } from "react-hook-form";
import { FormTable, FormRowController, FormInput } from "@/components/ui/form";
import { InoutCreateSchema, InoutCreateType, MaterialNameType } from "../types";
import { useValidation } from "@/hooks/useValidation";
import { fetcher } from "@/libs/fetcher";
import { useAlert } from "@/hooks/useAlert";
import { useInoutPage } from "../context";
import { useEffect, useState } from "react";

export default function Form1() {
    const { validate } = useValidation();
    const { showSuccess, showError } = useAlert();
    const { refreshData, closeModal } = useInoutPage();

    const [materials, setMaterials] = useState<MaterialNameType[]>([]);

    const { control, handleSubmit, reset } = useForm<InoutCreateType>({
        defaultValues: {
            materialId: 0,
            quantity: 0,
            reason: "",
            division: 1,
        },
    });

    useEffect(() => {
        const fetchMaterials = async () => {
            try {
                const response = await fetcher.get<MaterialNameType[]>("/api/inventory/materialName");
                setMaterials(response);
            } catch (error) {
                console.error("자재 목록 조회 오류:", error);
                showError("자재 목록을 불러오는데 실패했습니다.");
            }
        };

        fetchMaterials();
    }, [showError]);

    const onSubmit = async (data: InoutCreateType) => {
        try {
            if (data.materialId === 0) {
                showError("자재를 선택해주세요.");
                return;
            }

            if (data.quantity <= 0) {
                showError("수량은 0보다 커야 합니다.");
                return;
            }

            const payload = {
                materialId: Number(data.materialId),
                quantity: Number(data.quantity),
                reason: data.reason,
                division: Number(data.division),
            };

            if (!validate(InoutCreateSchema, payload)) return;

            await fetcher.post("/api/inventory/inout", payload);

            showSuccess(
                `${data.division === 1 ? "입고" : "출고"}가 성공적으로 등록되었습니다.`
            );
            reset({
                materialId: 0,
                quantity: 0,
                reason: "",
                division: 1,
            });
            refreshData();
            closeModal?.();
        } catch (error) {
            console.error("등록 오류:", error);
            showError(
                error instanceof Error
                    ? error.message
                    : "입출고 등록에 실패했습니다."
            );
        }
    };

    return (
        <FormTable onSubmit={handleSubmit(onSubmit)}>
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "materialId",
                        label: "자재명",
                        children: (
                            <Controller
                                name="materialId"
                                control={control}
                                render={({ field }) => (
                                    <select
                                        {...field}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        onChange={(e) => field.onChange(Number(e.target.value))}
                                    >
                                        <option value={0}>자재를 선택하세요</option>
                                        {materials.map((material) => (
                                            <option key={material.id} value={material.id}>
                                                {material.materialName}
                                            </option>
                                        ))}
                                    </select>
                                )}
                            />
                        ),
                    },
                    {
                        name: "quantity",
                        label: "수량",
                        children: (
                            <Controller
                                name="quantity"
                                control={control}
                                render={({ field }) => (
                                    <input
                                        type="number"
                                        {...field}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="수량을 입력하세요"
                                        onChange={(e) => field.onChange(Number(e.target.value))}
                                    />
                                )}
                            />
                        ),
                    },
                    {
                        name: "division",
                        label: "구분",
                        children: (
                            <Controller
                                name="division"
                                control={control}
                                render={({ field }) => (
                                    <select
                                        {...field}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        onChange={(e) => field.onChange(Number(e.target.value))}
                                    >
                                        <option value={1}>입고</option>
                                        <option value={2}>출고</option>
                                    </select>
                                )}
                            />
                        ),
                    },
                    {
                        name: "reason",
                        label: "사유",
                        children: (
                            <FormInput placeholder="사유를 입력하세요" />
                        ),
                    },
                ]}
            />
        </FormTable>
    );
}