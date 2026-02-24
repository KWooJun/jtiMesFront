"use client";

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
    { label: "N/A", value: "N/A" },
    { label: "caution 주의", value: "caution 주의" },
];

interface AsscyResultItem {
    id?: number;
    testMethod: string;
    allowableLimit: string;
    testResult: string;
    result: number;
    order: number;
}

interface AsscyData {
    id?: number;
    storeId: number;
    division: string;
    bearingNumber: string;
    resultList: AsscyResultItem[];
}

interface AsscyFormItem {
    division: string;
    bearingNumber: string;
    resultList: AsscyResultItem[];
}

const DIVISION_GROUPS = [
    "Drice End Assy Clearance 부하측 조립공차",
    "Non Drive End Assy Clearance 반부하측 조립공차",
];

export default function Asscy() {
    const { selectedRow } = usePage();
    const { showError } = useAlert();
    const { registerSave } = useMechanicalSave();

    const { data, mutate } = useSWR<AsscyData[]>(
        selectedRow
            ? `/api/receiving/inspection/mechanical/ASSCYClearance?id=${selectedRow.id}`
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
        return DIVISION_GROUPS.map(divisionGroup => {
            const existingData = data?.find(d => d.division === divisionGroup);

            if (existingData?.resultList && existingData.resultList.length >= 2) {
                return {
                    division: divisionGroup,
                    bearingNumber: existingData.bearingNumber || "",
                    resultList: [
                        existingData.resultList.find(r => r.order === 1) || {
                            testMethod: "",
                            allowableLimit: "",
                            testResult: "",
                            result: 0,
                            order: 1,
                        },
                        existingData.resultList.find(r => r.order === 2) || {
                            testMethod: "",
                            allowableLimit: "",
                            testResult: "",
                            result: 0,
                            order: 2,
                        },
                    ],
                };
            }

            return {
                division: divisionGroup,
                bearingNumber: "",
                resultList: [
                    {
                        testMethod: "",
                        allowableLimit: "",
                        testResult: "",
                        result: 0,
                        order: 1,
                    },
                    {
                        testMethod: "",
                        allowableLimit: "",
                        testResult: "",
                        result: 0,
                        order: 2,
                    },
                ],
            };
        });
    }, [data]);

    const [formData, setFormData] = useState<AsscyFormItem[]>(
        DIVISION_GROUPS.map(divisionGroup => ({
            division: divisionGroup,
            bearingNumber: "",
            resultList: [
                {
                    testMethod: "",
                    allowableLimit: "",
                    testResult: "",
                    result: 0,
                    order: 1,
                },
                {
                    testMethod: "",
                    allowableLimit: "",
                    testResult: "",
                    result: 0,
                    order: 2,
                },
            ],
        }))
    );

    useEffect(() => {
        setFormData(initialFormData);
    }, [initialFormData]);

    const handleResultChange = useCallback((division: string, order: number, field: string, value: any) => {
        const actualValue = typeof value === 'object' && value?.target?.value
            ? value.target.value
            : value;

        setFormData(prev => prev.map(item =>
            item.division === division
                ? {
                    ...item,
                    resultList: item.resultList.map((r: AsscyResultItem) =>
                        r.order === order
                            ? {
                                ...r,
                                [field]: field === 'result'
                                    ? (Number(actualValue) || 0)
                                    : String(actualValue)
                            }
                            : r
                    ),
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
                bearingNumber: item.bearingNumber || "",
                resultList: item.resultList.map((r: AsscyResultItem) => {
                    const existingResult = existingData?.resultList?.find(er => er.order === r.order);
                    const resultPayload: any = {
                        testMethod: r.testMethod || "",
                        allowableLimit: r.allowableLimit || "",
                        testResult: r.testResult || "",
                        result: Number(r.result) || 0,
                        order: r.order,
                    };
                    if (existingResult?.id) {
                        resultPayload.id = existingResult.id;
                    }
                    return resultPayload;
                }),
            };

            if (existingData?.id) {
                payload.id = existingData.id;
            }

            console.log('ASSCY save payload:', payload);

            await fetcher.post("/api/receiving/inspection/mechanical/ASSCYClearance", payload);
        }

        await mutate();
    }, [selectedRow, data, formData, mutate, showError]);

    useEffect(() => {
        registerSave("asscy", handleSave);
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

    const getDataByDivision = (division: string) => {
        return formData.find(d => d.division === division) || {
            division,
            bearingNumber: "",
            resultList: [
                { testMethod: "", allowableLimit: "", testResult: "", result: 0, order: 1 },
                { testMethod: "", allowableLimit: "", testResult: "", result: 0, order: 2 },
            ],
        };
    };

    const renderTable = (sectionTitle: string, division: string) => {
        const divData = getDataByDivision(division);
        const shaftResult = divData.resultList.find(r => r.order === 1) || divData.resultList[0];
        const housingResult = divData.resultList.find(r => r.order === 2) || divData.resultList[1];

        return (
            <table className="w-full border-collapse text-xs">
                <colgroup>
                    <col style={{ width: '300px' }} />
                    <col style={{ width: '200px' }} />
                    <col style={{ width: '200px' }} />
                    <col />
                    <col />
                    <col />
                    <col />
                </colgroup>
                <thead>
                <tr>
                    <th className="border border-gray-300 px-2 py-1 bg-blue-100 text-center text-xs whitespace-pre-line font-normal" rowSpan={2}></th>
                    <th className="border border-gray-300 px-2 py-1 bg-blue-100 text-center text-xs whitespace-pre-line font-normal" rowSpan={2}>Bearing No.<br/>베어링 번호</th>
                    <th className="border border-gray-300 px-2 py-1 bg-blue-100 text-center text-xs whitespace-pre-line font-normal" rowSpan={2}></th>
                    <th className="border border-gray-300 px-2 py-1 bg-blue-100 text-center text-xs whitespace-pre-line font-normal" rowSpan={2}>측정값</th>
                    <th className="border border-gray-300 px-2 py-1 bg-blue-100 text-center text-xs whitespace-pre-line font-normal">시험방법</th>
                    <th className="border border-gray-300 px-2 py-1 bg-blue-100 text-center text-xs whitespace-pre-line font-normal">허용한도</th>
                    <th className="border border-gray-300 px-2 py-1 bg-blue-100 text-center text-xs whitespace-pre-line font-normal">시험결과</th>
                </tr>
                </thead>
                <tbody>
                {/* Shaft O.D 행 */}
                <tr>
                    <td className="border border-gray-300 px-2 py-1 text-center font-semibold" rowSpan={2}>
                        {sectionTitle}
                    </td>
                    <td className="border border-gray-300 px-2 py-1" rowSpan={2}>
                        <input
                            type="text"
                            value={divData.bearingNumber}
                            onChange={(e) => handleBearingNumberChange(division, e.target.value)}
                            className="w-full px-2 py-1 text-xs focus:outline-none bg-transparent border border-gray-300 rounded"
                            placeholder="베어링 번호"
                        />
                    </td>
                    <td className="border border-gray-300 px-2 py-1 text-xs">
                        Shaft O.D 축외경
                    </td>
                    <td className="border border-gray-300 px-2 py-1">
                        <input
                            type="number"
                            step="0.01"
                            value={shaftResult.result || 0}
                            onChange={(e) => handleResultChange(division, 1, "result", e.target.value)}
                            className="w-full px-2 py-1 text-xs focus:outline-none bg-transparent border border-gray-300 rounded"
                            placeholder="측정값"
                        />
                    </td>
                    <td className="border border-gray-300 px-2 py-1">
                        <div className="border border-gray-300 rounded">
                            <MySelect
                                value={shaftResult.testMethod || ""}
                                onChange={(value) => {
                                    const actualValue = typeof value === 'object' && value?.target?.value
                                        ? value.target.value
                                        : value;
                                    handleResultChange(division, 1, "testMethod", actualValue);
                                }}
                                options={testMethodSelectOptions}
                                placeholder="선택"
                            />
                        </div>
                    </td>
                    <td className="border border-gray-300 px-2 py-1">
                        <div className="border border-gray-300 rounded">
                            <MySelect
                                value={shaftResult.allowableLimit || ""}
                                onChange={(value) => {
                                    const actualValue = typeof value === 'object' && value?.target?.value
                                        ? value.target.value
                                        : value;
                                    handleResultChange(division, 1, "allowableLimit", actualValue);
                                }}
                                options={allowableLimitSelectOptions}
                                placeholder="선택"
                            />
                        </div>
                    </td>
                    <td className="border border-gray-300 px-2 py-1">
                        <div className="border border-gray-300 rounded">
                            <MySelect
                                value={shaftResult.testResult || ""}
                                onChange={(value) => {
                                    const actualValue = typeof value === 'object' && value?.target?.value
                                        ? value.target.value
                                        : value;
                                    handleResultChange(division, 1, "testResult", actualValue);
                                }}
                                options={TEST_RESULT_OPTIONS}
                                placeholder="선택"
                            />
                        </div>
                    </td>
                </tr>

                {/* Housing I.D 행 */}
                <tr>
                    <td className="border border-gray-300 px-2 py-1 text-xs">
                        Housing I.D 하우징내경
                    </td>
                    <td className="border border-gray-300 px-2 py-1">
                        <input
                            type="number"
                            step="0.01"
                            value={housingResult.result || 0}
                            onChange={(e) => handleResultChange(division, 2, "result", e.target.value)}
                            className="w-full px-2 py-1 text-xs focus:outline-none bg-transparent border border-gray-300 rounded"
                            placeholder="측정값"
                        />
                    </td>
                    <td className="border border-gray-300 px-2 py-1">
                        <div className="border border-gray-300 rounded">
                            <MySelect
                                value={housingResult.testMethod || ""}
                                onChange={(value) => {
                                    const actualValue = typeof value === 'object' && value?.target?.value
                                        ? value.target.value
                                        : value;
                                    handleResultChange(division, 2, "testMethod", actualValue);
                                }}
                                options={testMethodSelectOptions}
                                placeholder="선택"
                            />
                        </div>
                    </td>
                    <td className="border border-gray-300 px-2 py-1">
                        <div className="border border-gray-300 rounded">
                            <MySelect
                                value={housingResult.allowableLimit || ""}
                                onChange={(value) => {
                                    const actualValue = typeof value === 'object' && value?.target?.value
                                        ? value.target.value
                                        : value;
                                    handleResultChange(division, 2, "allowableLimit", actualValue);
                                }}
                                options={allowableLimitSelectOptions}
                                placeholder="선택"
                            />
                        </div>
                    </td>
                    <td className="border border-gray-300 px-2 py-1">
                        <div className="border border-gray-300 rounded">
                            <MySelect
                                value={housingResult.testResult || ""}
                                onChange={(value) => {
                                    const actualValue = typeof value === 'object' && value?.target?.value
                                        ? value.target.value
                                        : value;
                                    handleResultChange(division, 2, "testResult", actualValue);
                                }}
                                options={TEST_RESULT_OPTIONS}
                                placeholder="선택"
                            />
                        </div>
                    </td>
                </tr>
                </tbody>
            </table>
        );
    };

    return (
        <div className="space-y-4">
            {renderTable("Drice End Assy Clearance\n부하측 조립공차", "Drice End Assy Clearance 부하측 조립공차")}
            {renderTable("Non Drive End Assy Clearance\n반부하측 조립공차", "Non Drive End Assy Clearance 반부하측 조립공차")}
        </div>
    );
}