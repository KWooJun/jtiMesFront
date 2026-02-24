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

interface SpringData {
    id?: number;
    storeId: number;
    testMethod: string;
    allowableLimit: string;
    testResult: string;
    min90: number;
    max180: number;
    avg270: number;
    order: number;
}

const DEFAULT_FORM_DATA = {
    testMethod: "",
    allowableLimit: "",
    testResult: "",
    min90: 0,
    max180: 0,
    avg270: 0,
};

export default function Spring() {
    const { selectedRow } = usePage();
    const { showError } = useAlert();
    const { registerSave } = useMechanicalSave();

    const { data, mutate } = useSWR<SpringData[]>(
        selectedRow
            ? `/api/receiving/inspection/mechanical?id=${selectedRow.id}`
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

    const [formData, setFormData] = useState<any>(DEFAULT_FORM_DATA);

    useEffect(() => {
        // order=1인 데이터 찾기 (Spring)
        const springData = data && data.length > 0
            ? data.find(d => d.order === 1)
            : null;

        if (springData) {
            setFormData({
                testMethod: springData.testMethod || "",
                allowableLimit: springData.allowableLimit || "",
                testResult: springData.testResult || "",
                min90: springData.min90 || 0,
                max180: springData.max180 || 0,
                avg270: springData.avg270 || 0,
            });
        } else {
            setFormData(DEFAULT_FORM_DATA);
        }
    }, [data]);

    useEffect(() => {
        if (selectedRow?.id) {
            mutate();
        }
    }, [selectedRow?.id, mutate]);

    const handleChange = useCallback((field: string, value: any) => {
        const actualValue = typeof value === 'object' && value?.target?.value
            ? value.target.value
            : value;
        setFormData((prev: any) => ({
            ...prev,
            [field]: field === 'min90' || field === 'max180' || field === 'avg270'
                ? (Number(actualValue) || 0)
                : actualValue
        }));
    }, []);

    const handleSave = useCallback(async () => {
        if (!selectedRow?.id) {
            showError("입고 정보를 먼저 선택해주세요.");
            throw new Error("No selected row");
        }

        // order=1인 데이터 찾기
        const existingData = data && data.length > 0
            ? data.find(d => d.order === 1)
            : null;

        const payload: any = {
            storeId: selectedRow.id,
            testMethod: formData.testMethod,
            allowableLimit: formData.allowableLimit,
            testResult: formData.testResult,
            min90: Number(formData.min90) || 0,
            max180: Number(formData.max180) || 0,
            avg270: Number(formData.avg270) || 0,
            order: 1,  // Spring은 항상 order=1
        };

        if (existingData?.id) {
            payload.id = existingData.id;
        }

        console.log('Spring save payload:', payload);

        await fetcher.post("/api/receiving/inspection/mechanical", payload);
        await mutate();
    }, [selectedRow, data, formData, mutate, showError]);

    useEffect(() => {
        registerSave("spring", handleSave);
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

    const displayData = useMemo(() => [
        {
            minimum: formData.min90,
            maximum: formData.max180,
            average: formData.avg270,
        }
    ], [formData]);

    const columns = [
        {
            header: "스프링 장력",
            columns: [
                {
                    accessorKey: "minimum",
                    header: "Minimum",
                    cell: () => (
                        <input
                            type="number"
                            step="0.0001"
                            value={formData.min90}
                            onChange={(e) => handleChange("min90", e.target.value)}
                            className="w-full px-2 py-1 focus:outline-none bg-transparent border border-gray-300 rounded"
                        />
                    ),
                },
                {
                    accessorKey: "maximum",
                    header: "Maximum",
                    cell: () => (
                        <input
                            type="number"
                            step="0.0001"
                            value={formData.max180}
                            onChange={(e) => handleChange("max180", e.target.value)}
                            className="w-full px-2 py-1 focus:outline-none bg-transparent border border-gray-300 rounded"
                        />
                    ),
                },
                {
                    accessorKey: "average",
                    header: "Average",
                    cell: () => (
                        <input
                            type="number"
                            step="0.0001"
                            value={formData.avg270}
                            onChange={(e) => handleChange("avg270", e.target.value)}
                            className="w-full px-2 py-1 focus:outline-none bg-transparent border border-gray-300 rounded"
                        />
                    ),
                },
            ],
        },
        {
            accessorKey: "testMethod",
            header: "시험방법",
            cell: () => (
                <div className="w-full border border-gray-300 rounded">
                    <MySelect
                        value={formData.testMethod}
                        onChange={(value) => {
                            const actualValue = typeof value === 'object' && value?.target?.value
                                ? value.target.value
                                : value;
                            handleChange("testMethod", actualValue);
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
                        value={formData.allowableLimit}
                        onChange={(value) => {
                            const actualValue = typeof value === 'object' && value?.target?.value
                                ? value.target.value
                                : value;
                            handleChange("allowableLimit", actualValue);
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
                        value={formData.testResult}
                        onChange={(value) => {
                            const actualValue = typeof value === 'object' && value?.target?.value
                                ? value.target.value
                                : value;
                            handleChange("testResult", actualValue);
                        }}
                        options={TEST_RESULT_OPTIONS}
                        placeholder="선택"
                    />
                </div>
            ),
        },
    ];

    return (
        <div>
            <SimpleTable columns={columns} data={displayData} />
        </div>
    );
}