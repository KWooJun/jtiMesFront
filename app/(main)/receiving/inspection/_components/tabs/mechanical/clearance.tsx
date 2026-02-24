"use client";

import SimpleTable from "@/components/ui/simpleTable";
import { usePage } from "../../../context";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import { useEffect, useState, useCallback, useMemo } from "react";
import MySelect from "@/components/ui/input/mySelect";
import { useMechanicalSave } from "./mechanicalWrapper";

interface CodeOption {
    id: number;
    code: string;
    codeName: string;
}

const TEST_RESULT_OPTIONS = [
    { label: "GOOD 양호", value: "GOOD 양호" },
    { label: "FAIL 불량", value: "FAIL 불량" },
    { label: "N/A", value: "N/A" },
    { label: "caution 주의", value: "caution 주의" },
];

interface ClearanceData {
    id?: number;
    storeId: number;
    division: string;
    bearingNumber: string;
    resultList: Array<{
        id?: number;
        testMethod: string;
        allowableLimit: string;
        testResult: string;
        result: number;
        order: number;
    }>;
}

const ALL_DIVISIONS = [
    "중성점1",
    "중성점2",
    "Brush No.",
    "Brush Size 브러쉬 규격",
];

export default function Clearance() {
    const { selectedRow } = usePage();
    const { registerSave, registerMutate } = useMechanicalSave();

    const { data, mutate } = useSWR<ClearanceData[]>(
        selectedRow
            ? `/api/receiving/inspection/mechanical/clearance?id=${selectedRow.id}`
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
        return ALL_DIVISIONS.map(division => {
            const existingData = data?.find(d => d.division === division);
            if (existingData?.resultList) {
                return {
                    division,
                    bearingNumber: existingData.bearingNumber || "",
                    resultList: existingData.resultList,
                };
            }
            return {
                division,
                bearingNumber: "",
                resultList: [{
                    testMethod: "",
                    allowableLimit: "",
                    testResult: "",
                    result: 0,
                    order: 1,
                }],
            };
        });
    }, [data]);

    const [formData, setFormData] = useState<any[]>(
        ALL_DIVISIONS.map(division => ({
            division,
            bearingNumber: "",
            resultList: [{
                testMethod: "",
                allowableLimit: "",
                testResult: "",
                result: 0,
                order: 1,
            }],
        }))
    );

    useEffect(() => {
        setFormData(initialFormData);
    }, [initialFormData]);

    // 저장 함수 등록
    useEffect(() => {
        const saveFn = async () => {
            if (!selectedRow?.id) return;

            // 각 division별로 개별 저장
            const savePromises = formData.map(item => {
                const payload = {
                    storeId: selectedRow.id,
                    division: item.division,
                    bearingNumber: item.bearingNumber,
                    resultList: item.resultList.map((r: any, index: number) => ({
                        testMethod: r.testMethod,
                        allowableLimit: r.allowableLimit,
                        testResult: r.testResult,
                        result: r.result,
                        order: index + 1,
                    })),
                };
                return fetcher.post("/api/receiving/inspection/mechanical/clearance", payload);
            });

            await Promise.all(savePromises);
        };

        const mutateFn = async () => {
            await mutate();
        };

        registerSave("clearance", saveFn);
        registerMutate("clearance", mutateFn);
    }, [formData, selectedRow?.id, registerSave, registerMutate, mutate]);

    const handleChange = useCallback((division: string, field: string, value: any) => {
        const actualValue = typeof value === 'object' && value?.target?.value
            ? value.target.value
            : value;

        setFormData(prev => prev.map(item =>
            item.division === division
                ? {
                    ...item,
                    resultList: item.resultList.map((r: any) => ({
                        ...r,
                        [field]: field === 'result' ? (Number(actualValue) || 0) : actualValue
                    }))
                }
                : item
        ));
    }, []);

    const handleBearingNumberChange = useCallback((division: string, value: string) => {
        setFormData(prev => prev.map(item =>
            item.division === division
                ? { ...item, bearingNumber: value }
                : item
        ));
    }, []);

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

    const getDataByDivision = (division: string) => {
        return formData.find(d => d.division === division) || {
            division,
            bearingNumber: "",
            resultList: [{ testMethod: "", allowableLimit: "", testResult: "", result: 0, order: 1 }],
        };
    };

    return (
        <div className="space-y-6">
            {/* 중성점 */}
            <div>
                {["중성점1"].map((division) => {
                    const divData = getDataByDivision(division);

                    const columns = [
                        {
                            accessorKey: "division",
                            header: "중성점",
                            cell: () => (
                                <input
                                    type="number"
                                    step="0.01"
                                    value={divData.resultList[0]?.result ?? 0}
                                    onChange={(e) => handleChange(division, "result", e.target.value)}
                                    className="w-full px-2 py-1 focus:outline-none bg-transparent border border-gray-300 rounded"
                                />
                            ),
                        },
                        {
                            accessorKey: "testMethod",
                            header: "시험방법",
                            cell: () => (
                                <div className="w-full border border-gray-300 rounded">
                                    <MySelect
                                        value={divData.resultList[0]?.testMethod || ""}
                                        onChange={(value) => {
                                            const actualValue = typeof value === 'object' && value?.target?.value
                                                ? value.target.value
                                                : value;
                                            handleChange(division, "testMethod", actualValue);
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
                                        value={divData.resultList[0]?.allowableLimit || ""}
                                        onChange={(value) => {
                                            const actualValue = typeof value === 'object' && value?.target?.value
                                                ? value.target.value
                                                : value;
                                            handleChange(division, "allowableLimit", actualValue);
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
                                        value={divData.resultList[0]?.testResult || ""}
                                        onChange={(value) => {
                                            const actualValue = typeof value === 'object' && value?.target?.value
                                                ? value.target.value
                                                : value;
                                            handleChange(division, "testResult", actualValue);
                                        }}
                                        options={TEST_RESULT_OPTIONS}
                                        placeholder="선택"
                                    />
                                </div>
                            ),
                        },
                    ];

                    return <SimpleTable key={division} columns={columns} data={[divData]} />;
                })}
            </div>

            {/* Brush Current Density 전류영도 */}
            <div>
                {["중성점2"].map((division) => {
                    const divData = getDataByDivision(division);

                    const columns = [
                        {
                            accessorKey: "division",
                            header: "Brush Current Density 전류영도",
                            cell: () => (
                                <input
                                    type="number"
                                    step="0.01"
                                    value={divData.resultList[0]?.result ?? 0}
                                    onChange={(e) => handleChange(division, "result", e.target.value)}
                                    className="w-full px-2 py-1 focus:outline-none bg-transparent border border-gray-300 rounded"
                                />
                            ),
                        },
                        {
                            accessorKey: "testMethod",
                            header: "시험방법",
                            cell: () => (
                                <div className="w-full border border-gray-300 rounded">
                                    <MySelect
                                        value={divData.resultList[0]?.testMethod || ""}
                                        onChange={(value) => {
                                            const actualValue = typeof value === 'object' && value?.target?.value
                                                ? value.target.value
                                                : value;
                                            handleChange(division, "testMethod", actualValue);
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
                                        value={divData.resultList[0]?.allowableLimit || ""}
                                        onChange={(value) => {
                                            const actualValue = typeof value === 'object' && value?.target?.value
                                                ? value.target.value
                                                : value;
                                            handleChange(division, "allowableLimit", actualValue);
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
                                        value={divData.resultList[0]?.testResult || ""}
                                        onChange={(value) => {
                                            const actualValue = typeof value === 'object' && value?.target?.value
                                                ? value.target.value
                                                : value;
                                            handleChange(division, "testResult", actualValue);
                                        }}
                                        options={TEST_RESULT_OPTIONS}
                                        placeholder="선택"
                                    />
                                </div>
                            ),
                        },
                    ];

                    return <SimpleTable key={division} columns={columns} data={[divData]} />;
                })}
            </div>

            {/* Brush Specification */}
            <div>
                <div className="font-bold text-lg mb-2">Bursh Specification 브러쉬 사양</div>
                {["Brush No.", "Brush Size 브러쉬 규격"].map((division) => {
                    const divData = getDataByDivision(division);
                    const columns = [
                        {
                            accessorKey: "division",
                            header: division,
                            cell: () => (
                                <input
                                    type="text"
                                    value={divData.bearingNumber}
                                    onChange={(e) => handleBearingNumberChange(division, e.target.value)}
                                    className="w-full px-2 py-1 focus:outline-none bg-transparent border border-gray-300 rounded"
                                    placeholder="측정값"
                                />
                            ),
                        },
                        {
                            accessorKey: "testMethod",
                            header: "시험방법",
                            cell: () => (
                                <div className="w-full border border-gray-300 rounded">
                                    <MySelect
                                        value={divData.resultList[0]?.testMethod || ""}
                                        onChange={(value) => {
                                            const actualValue = typeof value === 'object' && value?.target?.value
                                                ? value.target.value
                                                : value;
                                            handleChange(division, "testMethod", actualValue);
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
                                        value={divData.resultList[0]?.allowableLimit || ""}
                                        onChange={(value) => {
                                            const actualValue = typeof value === 'object' && value?.target?.value
                                                ? value.target.value
                                                : value;
                                            handleChange(division, "allowableLimit", actualValue);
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
                                        value={divData.resultList[0]?.testResult || ""}
                                        onChange={(value) => {
                                            const actualValue = typeof value === 'object' && value?.target?.value
                                                ? value.target.value
                                                : value;
                                            handleChange(division, "testResult", actualValue);
                                        }}
                                        options={TEST_RESULT_OPTIONS}
                                        placeholder="선택"
                                    />
                                </div>
                            ),
                        },
                    ];

                    return <SimpleTable key={division} columns={columns} data={[divData]} />;
                })}
            </div>
        </div>
    );
}