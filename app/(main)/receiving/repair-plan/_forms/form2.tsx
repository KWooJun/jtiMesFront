"use client";

import { useForm, useFieldArray, Controller } from "react-hook-form";
import { FormTable, FormRowController, FormInput } from "@/components/ui/form";
import FormDateInput from "@/components/ui/form/FormDateInput";
import { RepairPlanWithOutsourcingSchema, RepairPlanWithOutsourcingType, OutsourcingType } from "../types";
import { useValidation } from "@/hooks/useValidation";
import { fetcher } from "@/libs/fetcher";
import { useAlert } from "@/hooks/useAlert";
import { useRepairPlanPage } from "../context";
import MyButton from "@/components/ui/myButton";
import { useEffect, useState } from "react";
import useSWR from "swr";

export default function Form2() {
    const { validate } = useValidation();
    const { showSuccess, showError } = useAlert();
    const { refreshData, closeModal, selectedRow, setSelectedRow } = useRepairPlanPage();
    const [productNames, setProductNames] = useState<string[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    const { data: workContents, isLoading: workContentLoading } = useSWR(
        "/api/master-data/common-code/workContent",
        fetcher.get
    );

    const { control, handleSubmit, reset, watch } = useForm<RepairPlanWithOutsourcingType>({
        defaultValues: {
            id: undefined,
            productName: "",
            problem: "",
            designContent: "",
            testDueDate: "",
            outsourcingList: [],
        },
    });

    const { fields, append, remove } = useFieldArray({
        control,
        name: "outsourcingList",
    });

    // 제품명 목록 가져오기
    useEffect(() => {
        const fetchProductNames = async () => {
            try {
                setIsLoading(true);
                const response = await fetcher.get<string[]>("/api/receiving/repair-plan/product-name");

                // ⭐️ 중복 제거 + 정렬
                const uniqueNames = [...new Set(response)].sort();
                setProductNames(uniqueNames);

                // 디버깅용
                if (response.length !== uniqueNames.length) {
                    console.warn(`⚠️ 제품명 중복 ${response.length - uniqueNames.length}건 제거됨`);
                }
            } catch (error) {
                console.error("제품명 목록 조회 오류:", error);
                showError("제품명 목록을 불러오는데 실패했습니다.");
            } finally {
                setIsLoading(false);
            }
        };

        fetchProductNames();
    }, [showError]);

    // 수정 모드일 때만 데이터 설정
    useEffect(() => {
        if (selectedRow && selectedRow.id) {
            const fetchOutsourcing = async () => {
                try {
                    const outsourcingList = await fetcher.get<OutsourcingType[]>(
                        `/api/receiving/repair-plan/outsourcing?repairDesignId=${selectedRow.id}`
                    );
                    reset({
                        id: selectedRow.id,
                        productName: selectedRow.productName,
                        problem: selectedRow.problem || "",
                        workContent: selectedRow.designContent || "",  // ← 여기
                        testDueDate: selectedRow.testDueDate || "",
                        outsourcingList: (outsourcingList || []).map(item => ({
                            ...item,
                            companyName: item.companyName || "",
                            expectedDeliveryDate: item.expectedDeliveryDate || "",
                            reason: item.reason || "",
                            storeDate: item.storeDate || "",
                        })),
                    });
                } catch (error) {
                    console.error("외주 목록 조회 오류:", error);
                    reset({
                        id: selectedRow.id,
                        productName: selectedRow.productName,
                        problem: selectedRow.problem || "",
                        workContent: selectedRow.designContent || "",  // ← 여기
                        testDueDate: selectedRow.testDueDate || "",
                        outsourcingList: [],
                    });
                }
            };
            fetchOutsourcing();
        } else {
            reset({
                id: undefined,
                productName: "",
                problem: "",
                workContent: "",
                testDueDate: "",
                outsourcingList: [],
            });
        }
    }, [selectedRow, reset]);

    const onSubmit = async (data: RepairPlanWithOutsourcingType) => {
        try {
            const { workContent, ...rest } = data;
            const submitData = {
                ...rest,
                id: data.id ? Number(data.id) : undefined,
                designContent: workContent,
                outsourcingList: data.outsourcingList || [],
            };

            console.log("제출 데이터:", submitData);

            if (!validate(RepairPlanWithOutsourcingSchema, submitData)) return;

            const isEdit = !!submitData.id;

            await fetcher.post("/api/receiving/repair-plan", submitData);

            showSuccess(isEdit ? "수리설계가 성공적으로 수정되었습니다." : "수리설계가 성공적으로 등록되었습니다.");

            reset();
            setSelectedRow(null);
            refreshData();
            closeModal?.();
        } catch (error) {
            console.error("등록/수정 오류:", error);
            showError(
                error instanceof Error
                    ? error.message
                    : `수리설계 ${data.id ? '수정' : '등록'}에 실패했습니다.`
            );
        }
    };

    const inputStyle = {
        height: '45px',
        fontSize: '16px',
    };

    const isEditMode = !!watch("id");

    return (
        <div className="space-y-8">
            <FormTable noForm>
                <FormRowController
                    control={control}
                    fields={[
                        {
                            name: "productName",
                            label: "제품명",
                            children: (
                                <Controller
                                    name="productName"
                                    control={control}
                                    render={({ field }) => (
                                        <select
                                            {...field}
                                            disabled={isLoading || isEditMode}
                                            style={inputStyle}
                                            className="px-3 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded w-full"
                                        >
                                            <option value="">
                                                {isLoading ? "로딩중..." : "제품명을 선택하세요"}
                                            </option>
                                            {productNames.map((name) => (
                                                <option key={name} value={name}>
                                                    {name}
                                                </option>
                                            ))}
                                        </select>
                                    )}
                                />
                            )
                        },
                        {
                            name: "testDueDate",
                            label: "시험예정일",
                            children: <FormDateInput style={inputStyle} />
                        },
                    ]}
                />
                <FormRowController
                    control={control}
                    fields={[
                        {
                            name: "problem",
                            label: "문제점",
                            children: <FormInput placeholder="문제점을 입력하세요" style={inputStyle} />
                        },
                        {
                            name: "workContent",
                            label: "작업내용",
                            children: (
                                <Controller
                                    name="workContent"
                                    control={control}
                                    render={({ field }) => (
                                        <select
                                            {...field}
                                            disabled={workContentLoading}
                                            style={inputStyle}
                                            className="px-3 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded w-full"
                                        >
                                            <option value="">
                                                {workContentLoading ? "로딩중..." : "작업내용을 선택하세요"}
                                            </option>
                                            {workContents?.map((item: any) => (
                                                <option key={item.id} value={item.code}>
                                                    {item.code}
                                                </option>
                                            ))}
                                        </select>
                                    )}
                                />
                            ),
                        },
                    ]}
                />
            </FormTable>

            <div className="mt-6">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold">외주 목록</h3>
                    <MyButton
                        type="button"
                        variant="secondary"
                        onClick={() =>
                            append({
                                id: undefined,
                                companyName: "",
                                expectedDeliveryDate: "",
                                reason: "",
                                storeDate: "",
                            })
                        }
                    >
                        행 추가
                    </MyButton>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full border-collapse border border-gray-300" style={{minWidth: '1100px'}}>
                        <thead>
                        <tr className="bg-blue-100">
                            <th className="border border-gray-300 px-4 py-2" style={{width: '30px'}}>No</th>
                            <th className="border border-gray-300 px-4 py-2" style={{width: '100px'}}>업체명</th>
                            <th className="border border-gray-300 px-4 py-2" style={{width: '450px'}}>외주사유</th>
                            <th className="border border-gray-300 px-4 py-2" style={{width: '100px'}}>입고일</th>
                            <th className="border border-gray-300 px-4 py-2" style={{width: '100px'}}>납품예정일</th>
                            <th className="border border-gray-300 px-4 py-2" style={{width: '100px'}}>삭제</th>
                        </tr>
                        </thead>
                        <tbody>
                        {fields.length === 0 ? (
                            <tr>
                                <td colSpan={6} className="border border-gray-300 px-4 py-8 text-center text-gray-500">
                                    &quot;행 추가&quot; 버튼을 눌러 외주를 추가하세요
                                </td>
                            </tr>
                        ) : (
                            fields.map((field, index) => (
                                <tr key={field.id}>
                                    <td className="border border-gray-300 px-4 py-2 text-center">
                                        {index + 1}
                                    </td>
                                    <td className="border border-gray-300 px-2 py-2">
                                        <Controller
                                            name={`outsourcingList.${index}.companyName`}
                                            control={control}
                                            render={({ field }) => (
                                                <input
                                                    {...field}
                                                    value={field.value || ""}
                                                    type="text"
                                                    placeholder="업체명"
                                                    style={{width: '100%', minWidth: '100px', height: '45px', fontSize: '16px'}}
                                                    className="px-3 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
                                                />
                                            )}
                                        />
                                    </td>
                                    <td className="border border-gray-300 px-2 py-2">
                                        <Controller
                                            name={`outsourcingList.${index}.reason`}
                                            control={control}
                                            render={({ field }) => (
                                                <input
                                                    {...field}
                                                    value={field.value || ""}
                                                    type="text"
                                                    placeholder="외주사유"
                                                    style={{width: '100%', minWidth: '350px', height: '45px', fontSize: '16px'}}
                                                    className="px-3 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
                                                />
                                            )}
                                        />
                                    </td>
                                    <td className="border border-gray-300 px-2 py-2">
                                        <Controller
                                            name={`outsourcingList.${index}.storeDate`}
                                            control={control}
                                            render={({ field }) => (
                                                <input
                                                    {...field}
                                                    value={field.value || ""}
                                                    type="date"
                                                    style={{width: '100%', minWidth: '200px', height: '45px', fontSize: '16px'}}
                                                    className="px-3 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
                                                />
                                            )}
                                        />
                                    </td>
                                    <td className="border border-gray-300 px-2 py-2">
                                        <Controller
                                            name={`outsourcingList.${index}.expectedDeliveryDate`}
                                            control={control}
                                            render={({ field }) => (
                                                <input
                                                    {...field}
                                                    value={field.value || ""}
                                                    type="date"
                                                    style={{width: '100%', minWidth: '200px', height: '45px', fontSize: '16px'}}
                                                    className="px-3 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
                                                />
                                            )}
                                        />
                                    </td>
                                    <td className="border border-gray-300 px-2 py-2 text-center">
                                        <MyButton
                                            type="button"
                                            variant="danger"
                                            onClick={() => remove(index)}
                                        >
                                            삭제
                                        </MyButton>
                                    </td>
                                </tr>
                            ))
                        )}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="flex justify-end">
                <MyButton type="button" onClick={handleSubmit(onSubmit)}>
                    저장
                </MyButton>
            </div>
        </div>
    );
}