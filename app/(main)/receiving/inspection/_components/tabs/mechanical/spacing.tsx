"use client";

import SimpleTable from "@/components/ui/simpleTable";
import { usePage } from "../../../context";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import { useEffect, useState, useCallback, useMemo } from "react";
import MySelect from "@/components/ui/input/mySelect";
import { useAlert } from "@/hooks/useAlert";
import { useMechanicalSave } from "./mechanicalWrapper";

interface CodeOption {
    id: number;
    code: string;
    codeName: string;
}

const TEST_RESULT_OPTIONS = [
    { label: "GOOD 양호", value: "GOOD 양호" },
    { label: "FAIL 불량", value: "FAIL 불량" },
];

interface SpacingData {
    id?: number;
    storeId: number;
    division: string;
    result1: number;
    result2: number;
    result3: number;
    result4: number;
    result5: number;
    result6: number;
    result7: number;
    result8: number;
    result9: number;
    result10: number;
    testMethod: string;
    allowableLimit: string;
    testResult: string;
}

interface SpacingResultItem {
    testMethod: string;
    allowableLimit: string;
    testResult: string;
    result: number;
    order: number;
}

interface SpacingFormItem {
    division: string;
    resultList: SpacingResultItem[];
}

const DIVISION_LABELS = [
    "홀더와정류자간격",
    "브러쉬홀더간격",
    "브러쉬등간격"
];

export default function Spacing() {
    const { selectedRow } = usePage();
    const { showError } = useAlert();
    const { registerSave } = useMechanicalSave();

    const { data, mutate } = useSWR<SpacingData[]>(
        selectedRow
            ? `/api/receiving/inspection/mechanical/brush?id=${selectedRow.id}`
            : null,
        fetcher.get,
    );

    const { data: testMethodData } = useSWR<CodeOption[]>(
        "/api/receiving/inspection/test-method",
        fetcher.get,
    );

    const { data: allowableLimitData } = useSWR<CodeOption[]>(
        "/api/receiving/inspection/allowable-limit",
        fetcher.get,
    );

    useEffect(() => {
        if (selectedRow?.id) {
            mutate();
        }
    }, [selectedRow?.id, mutate]);

    const initialFormData = useMemo(() => {
        return DIVISION_LABELS.map(division => {
            const existingData = data?.find(d => d.division === division);
            if (existingData) {
                return {
                    division,
                    resultList: Array.from({ length: 10 }, (_, i) => ({
                        testMethod: existingData.testMethod || "",
                        allowableLimit: existingData.allowableLimit || "",
                        testResult: existingData.testResult || "",
                        result: (existingData as any)[`result${i + 1}`] || 0,
                        order: i + 1,
                    })),
                };
            }
            return {
                division,
                resultList: Array.from({ length: 10 }, (_, i) => ({
                    testMethod: "",
                    allowableLimit: "",
                    testResult: "",
                    result: 0,
                    order: i + 1,
                })),
            };
        });
    }, [data]);

    const [formData, setFormData] = useState<SpacingFormItem[]>(
        DIVISION_LABELS.map(division => ({
            division,
            resultList: Array.from({ length: 10 }, (_, i) => ({
                testMethod: "",
                allowableLimit: "",
                testResult: "",
                result: 0,
                order: i + 1,
            })),
        }))
    );

    useEffect(() => {
        setFormData(initialFormData);
    }, [initialFormData]);

    const handleResultChange = useCallback((divisionIndex: number, order: number, field: string, value: any) => {
        const actualValue = typeof value === 'object' && value?.target?.value
            ? value.target.value
            : value;

        setFormData(prev => prev.map((item, idx) => {
            if (idx !== divisionIndex) return item;
            return {
                ...item,
                resultList: item.resultList.map((r: SpacingResultItem) =>
                    r.order === order
                        ? { ...r, [field]: field === 'result' ? (Number(actualValue) || 0) : actualValue }
                        : r
                ),
            };
        }));
    }, []);

    const handleSave = useCallback(async () => {
        if (!selectedRow?.id) {
            showError("입고 정보를 먼저 선택해주세요.");
            throw new Error("No selected row");
        }

        for (const item of formData) {
            const existingData = data?.find(d => d.division === item.division);

            const payload: any = {
                storeId: selectedRow.id,
                division: item.division,
                result1: item.resultList[0]?.result || 0,
                result2: item.resultList[1]?.result || 0,
                result3: item.resultList[2]?.result || 0,
                result4: item.resultList[3]?.result || 0,
                result5: item.resultList[4]?.result || 0,
                result6: item.resultList[5]?.result || 0,
                result7: item.resultList[6]?.result || 0,
                result8: item.resultList[7]?.result || 0,
                result9: item.resultList[8]?.result || 0,
                result10: item.resultList[9]?.result || 0,
                testMethod: item.resultList[0]?.testMethod || "",
                allowableLimit: item.resultList[0]?.allowableLimit || "",
                testResult: item.resultList[0]?.testResult || "",
            };

            // 기존 데이터가 있을 때만 id 포함
            if (existingData?.id) {
                payload.id = existingData.id;
            }

            await fetcher.post("/api/receiving/inspection/mechanical/brush", payload);
        }

        await mutate();
    }, [selectedRow, data, formData, mutate, showError]);

    useEffect(() => {
        registerSave("spacing", handleSave);
    }, [registerSave, handleSave]);

    const testMethodSelectOptions = useMemo(() => {
        if (!testMethodData) return [];
        return testMethodData.map(option => ({
            label: option.codeName,
            value: option.codeName,
        }));
    }, [testMethodData]);

    const allowableLimitSelectOptions = useMemo(() => {
        if (!allowableLimitData) return [];
        return allowableLimitData.map(option => ({
            label: option.codeName,
            value: option.codeName,
        }));
    }, [allowableLimitData]);

    return (
        <div className="space-y-4">
            {formData.map((divisionData, divisionIndex) => {
                const columns = [
                    {
                        header: divisionData.division,
                        columns: Array.from({ length: 10 }, (_, i) => ({
                            accessorKey: `result_${i + 1}`,
                            header: `${i + 1}`,
                            size: 60,
                            cell: () => {
                                const resultItem = divisionData.resultList[i];
                                return (
                                    <input
                                        type="number"
                                        step="0.01"
                                        value={resultItem?.result ?? 0}
                                        onChange={(e) => handleResultChange(divisionIndex, i + 1, "result", e.target.value)}
                                        className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:border-blue-500 text-sm"
                                    />
                                );
                            },
                        })),
                    },
                    {
                        accessorKey: "testMethod",
                        header: "시험방법",
                        cell: () => (
                            <div className="w-full border border-gray-300 rounded">
                                <MySelect
                                    value={divisionData.resultList[0]?.testMethod || ""}
                                    onChange={(value) => {
                                        const actualValue = typeof value === 'object' && value?.target?.value
                                            ? value.target.value
                                            : value;
                                        setFormData(prev => prev.map((item, idx) => {
                                            if (idx !== divisionIndex) return item;
                                            return {
                                                ...item,
                                                resultList: item.resultList.map((r: SpacingResultItem) => ({
                                                    ...r,
                                                    testMethod: String(actualValue)
                                                })),
                                            };
                                        }));
                                    }}
                                    options={testMethodSelectOptions}
                                    placeholder="선택"
                                />
                            </div>
                        ),
                    },
                    {
                        accessorKey: "allowableLimit",
                        header: "허용한도",
                        cell: () => (
                            <div className="w-full border border-gray-300 rounded">
                                <MySelect
                                    value={divisionData.resultList[0]?.allowableLimit || ""}
                                    onChange={(value) => {
                                        const actualValue = typeof value === 'object' && value?.target?.value
                                            ? value.target.value
                                            : value;
                                        setFormData(prev => prev.map((item, idx) => {
                                            if (idx !== divisionIndex) return item;
                                            return {
                                                ...item,
                                                resultList: item.resultList.map((r: SpacingResultItem) => ({
                                                    ...r,
                                                    allowableLimit: String(actualValue)
                                                })),
                                            };
                                        }));
                                    }}
                                    options={allowableLimitSelectOptions}
                                    placeholder="선택"
                                />
                            </div>
                        ),
                    },
                    {
                        accessorKey: "testResult",
                        header: "시험결과",
                        cell: () => (
                            <div className="w-full border border-gray-300 rounded">
                                <MySelect
                                    value={divisionData.resultList[0]?.testResult || ""}
                                    onChange={(value) => {
                                        const actualValue = typeof value === 'object' && value?.target?.value
                                            ? value.target.value
                                            : value;
                                        setFormData(prev => prev.map((item, idx) => {
                                            if (idx !== divisionIndex) return item;
                                            return {
                                                ...item,
                                                resultList: item.resultList.map((r: SpacingResultItem) => ({
                                                    ...r,
                                                    testResult: String(actualValue)
                                                })),
                                            };
                                        }));
                                    }}
                                    options={TEST_RESULT_OPTIONS}
                                    placeholder="선택"
                                />
                            </div>
                        ),
                    },
                ];

                return (
                    <div key={divisionData.division}>
                        <SimpleTable columns={columns} data={[divisionData]} />
                    </div>
                );
            })}
        </div>
    );
}