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
    const [problemList, setProblemList] = useState<string[]>([]);

    const { data: workContents, isLoading: workContentLoading } = useSWR(
        "/api/master-data/common-code/workContent",
        fetcher.get
    );

    const { control, handleSubmit, reset, watch } = useForm<RepairPlanWithOutsourcingType>({
        defaultValues: {
            id: undefined,
            productName: "",
            problem: "",
            workContent: "",
            testDueDate: "",
            outsourcingList: [],
        },
    });

    const { fields, append, remove } = useFieldArray({
        control,
        name: "outsourcingList",
    });

    const selectedProductName = watch("productName");
    const isEditMode = !!watch("id");

    // 제품명 목록 가져오기
    useEffect(() => {
        const fetchProductNames = async () => {
            try {
                setIsLoading(true);
                const response = await fetcher.get<string[]>("/api/receiving/repair-plan/product-name");
                const uniqueNames = [...new Set(response)].sort();
                setProductNames(uniqueNames);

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

    // 제품명 선택시 storeId -> 문제점 가져오기
    useEffect(() => {
        const fetchProblem = async () => {
            if (!selectedProductName || isEditMode) {
                if (!isEditMode) {
                    setProblemList([]);
                }
                return;
            }

            try {
                // 1. storeId 가져오기
                const storeId = await fetcher.get<number>(
                    `/api/receiving/repair-plan/store-id?productName=${encodeURIComponent(selectedProductName)}`
                );

                if (!storeId) {
                    setProblemList([]);
                    return;
                }

                // 2. 문제점 가져오기
                const problemArray = await fetcher.get<string[]>(
                    `/api/receiving/repair-plan/measure?storeId=${storeId}`
                );

                setProblemList(problemArray || []);
            } catch (error) {
                console.error("문제점 조회 오류:", error);
                setProblemList([]);
            }
        };

        fetchProblem();
    }, [selectedProductName, isEditMode]);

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
                        workContent: selectedRow.designContent || "",
                        testDueDate: selectedRow.testDueDate || "",
                        outsourcingList: (outsourcingList || []).map(item => ({
                            ...item,
                            companyName: item.companyName || "",
                            expectedDeliveryDate: item.expectedDeliveryDate || "",
                            reason: item.reason || "",
                            storeDate: item.storeDate || "",
                        })),
                    });
                    // 수정 모드에서는 기존 문제점을 배열로 변환
                    const problems = selectedRow.problem ? selectedRow.problem.split(", ") : [];
                    setProblemList(problems);
                } catch (error) {
                    console.error("외주 목록 조회 오류:", error);
                    reset({
                        id: selectedRow.id,
                        productName: selectedRow.productName,
                        problem: selectedRow.problem || "",
                        workContent: selectedRow.designContent || "",
                        testDueDate: selectedRow.testDueDate || "",
                        outsourcingList: [],
                    });
                    const problems = selectedRow.problem ? selectedRow.problem.split(", ") : [];
                    setProblemList(problems);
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
            setProblemList([]);
        }
    }, [selectedRow, reset]);

    const onSubmit = async (data: RepairPlanWithOutsourcingType) => {
        try {
            const { workContent, ...rest } = data;
            const submitData = {
                ...rest,
                id: data.id ? Number(data.id) : undefined,
                designContent: workContent,
                problem: problemList.join(", "), // 배열을 문자열로 변환
                outsourcingList: data.outsourcingList || [],
            };

            console.log("제출 데이터:", submitData);

            if (!validate(RepairPlanWithOutsourcingSchema, submitData)) return;

            const isEdit = !!submitData.id;

            await fetcher.post("/api/receiving/repair-plan", submitData);

            showSuccess(isEdit ? "수리설계가 성공적으로 수정되었습니다." : "수리설계가 성공적으로 등록되었습니다.");

            reset();
            setSelectedRow(null);
            setProblemList([]);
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

    return (
        <div className="space-y-8">
            {/* 기본 정보 - FormTable */}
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
                                            value={field.value || ""}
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
                            name: "workContent",
                            label: "작업내용",
                            children: (
                                <Controller
                                    name="workContent"
                                    control={control}
                                    render={({ field }) => (
                                        <select
                                            {...field}
                                            value={field.value || ""}
                                            disabled={workContentLoading}
                                            style={inputStyle}
                                            className="px-3 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded w-full"
                                        >
                                            <option value="">
                                                {workContentLoading ? "로딩중..." : "작업내용을 선택하세요"}
                                            </option>
                                            {Array.isArray(workContents) && workContents.map((item: any) => (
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

            {/* 문제점 테이블 */}
            <div className="mt-6">
                <h3 className="text-lg font-semibold mb-4">문제점</h3>
                <div className="overflow-x-auto">
                    <table className="w-full border-collapse border border-gray-300">
                        <thead>
                        <tr className="bg-blue-100">
                            <th className="border border-gray-300 px-4 py-2">문제점</th>
                        </tr>
                        </thead>
                        <tbody>
                        {problemList.length === 0 ? (
                            <tr>
                                <td className="border border-gray-300 px-4 py-8 text-center text-gray-500">
                                    제품명을 선택하면 문제점이 표시됩니다
                                </td>
                            </tr>
                        ) : (
                            problemList.map((problem, index) => (
                                <tr key={index}>
                                    <td className="border border-gray-300 px-4 py-2">
                                        <div
                                            style={{...inputStyle, minHeight: '45px', height: 'auto'}}
                                            className="px-3 py-2 bg-gray-50 rounded flex items-center text-gray-700"
                                        >
                                            {problem}
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* 외주 목록 - 독립적인 테이블 */}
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

            {/* 제출 버튼 - 저장만 */}
            <div className="flex justify-end">
                <MyButton type="button" onClick={handleSubmit(onSubmit)}>
                    저장
                </MyButton>
            </div>
        </div>
    );
}