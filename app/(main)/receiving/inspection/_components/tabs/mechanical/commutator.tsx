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

interface CommutatorData {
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

export default function Commutator() {
    const { selectedRow } = usePage();
    const { showError } = useAlert();
    const { registerSave } = useMechanicalSave();

    const { data, mutate } = useSWR<CommutatorData[]>(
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

    // useMemo로 초기 formData 계산
    const initialFormData = useMemo(() => {
        const commutatorData = data && data.length > 0
            ? data.find(d => d.order === 0)
            : null;

        if (commutatorData) {
            return {
                testMethod: commutatorData.testMethod || "",
                allowableLimit: commutatorData.allowableLimit || "",
                testResult: commutatorData.testResult || "",
                min90: commutatorData.min90 || 0,
                max180: commutatorData.max180 || 0,
                avg270: commutatorData.avg270 || 0,
            };
        }
        return DEFAULT_FORM_DATA;
    }, [data]);

    const [formData, setFormData] = useState<any>(DEFAULT_FORM_DATA);

    // data가 변경될 때만 formData 업데이트
    useEffect(() => {
        const newFormData = initialFormData;
        // 실제로 변경된 경우에만 setState 호출
        if (JSON.stringify(formData) !== JSON.stringify(newFormData)) {
            setFormData(newFormData);
        }
    }, [initialFormData]); // formData를 의존성에서 제거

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
            [field]: ['min90', 'max180', 'avg270'].includes(field)
                ? (Number(actualValue) || 0)
                : actualValue
        }));
    }, []);

    const handleSave = useCallback(async () => {
        if (!selectedRow?.id) {
            showError("입고 정보를 먼저 선택해주세요.");
            return; // throw 대신 return
        }

        // order=0인 데이터 찾기
        const existingData = data && data.length > 0
            ? data.find(d => d.order === 0)
            : null;

        const payload: any = {
            storeId: selectedRow.id,
            testMethod: formData.testMethod || "",
            allowableLimit: formData.allowableLimit || "",
            testResult: formData.testResult || "",
            min90: Number(formData.min90) || 0,
            max180: Number(formData.max180) || 0,
            avg270: Number(formData.avg270) || 0,
            order: 0,  // Commutator는 항상 order=0
        };

        if (existingData?.id) {
            payload.id = existingData.id;
        }

        console.log('Commutator save payload:', payload);

        await fetcher.post("/api/receiving/inspection/mechanical", payload);
        await mutate();
    }, [selectedRow, data, formData, mutate, showError]);

    useEffect(() => {
        registerSave("commutator", handleSave);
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

    const displayData = useMemo(() => [formData], [formData]);

    const columns = [
        {
            header: "정류지 및 축 진원도",
            columns: [
                {
                    accessorKey: "min90",
                    header: "90",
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
                    accessorKey: "max180",
                    header: "180",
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
                    accessorKey: "avg270",
                    header: "270",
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