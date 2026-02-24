"use client";

import SimpleTable from "@/components/ui/simpleTable";
import { usePage } from "../../../context";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import { useEffect, useState, useCallback, useMemo } from "react";
import MySelect from "@/components/ui/input/mySelect";
import { useAlert } from "@/hooks/useAlert";
import { useMetalBearingSave } from "./metalBearingWrapper";
import { MetalBearingType } from "../../../types";

interface CodeOption {
    id: number;
    code: string;
    codeName: string;
}

const TEST_RESULT_OPTIONS = [
    { label: "GOOD 양호", value: "GOOD 양호" },
    { label: "FAIL 불량", value: "FAIL 불량" },
];

const UNIT_OPTIONS = [
    { label: "mm", value: "mm" },
    { label: "μm", value: "μm" },
];

const DEFAULT_FORM_DATA: MetalBearingType = {
    storeId: 0,
    testMethod: "",
    allowableLimit: "",
    testResult: "",
    angle90: 0,
    angle180: 0,
    angle270: 0,
    unit: "mm",
};

export default function Bearing() {
    const { selectedRow } = usePage();
    const { showError } = useAlert();
    const { registerSave, registerMutate } = useMetalBearingSave();

    const { data, mutate } = useSWR<MetalBearingType>(
        selectedRow
            ? `/api/receiving/inspection/metalBearing?id=${selectedRow.id}`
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
        if (data) {
            return data;
        }
        return DEFAULT_FORM_DATA;
    }, [data]);

    const [formData, setFormData] = useState<MetalBearingType>(DEFAULT_FORM_DATA);

    useEffect(() => {
        setFormData(initialFormData);
    }, [initialFormData]);

    const handleChange = useCallback((field: keyof MetalBearingType, value: any) => {
        const actualValue = typeof value === 'object' && value?.target?.value
            ? value.target.value
            : value;

        setFormData(prev => ({
            ...prev,
            [field]: ['angle90', 'angle180', 'angle270'].includes(field)
                ? (Number(actualValue) || 0)
                : actualValue
        }));
    }, []);

    const handleSave = useCallback(async () => {
        if (!selectedRow?.id) {
            showError("입고 정보를 먼저 선택해주세요.");
            throw new Error("No selected row");
        }

        const payload: any = {
            angle90: formData.angle90,
            angle180: formData.angle180,
            angle270: formData.angle270,
            testMethod: formData.testMethod,
            allowableLimit: formData.allowableLimit,
            testResult: formData.testResult,
            storeId: selectedRow.id,
        };

        // id가 있을 때만 포함 (수정 시)
        if (formData.id) {
            payload.id = formData.id;
        }

        await fetcher.post("/api/receiving/inspection/metalBearing", payload);
        await mutate();
    }, [selectedRow, formData, mutate, showError]);

    // ⭐️ 이 부분 추가!
    useEffect(() => {
        registerSave('bearing', handleSave);
        registerMutate('bearing', async () => {
            await mutate();
        });
    }, [handleSave, mutate, registerSave, registerMutate]);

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

    const columns = [
        {
            header: "베어링 축 진동",
            columns: [
                {
                    accessorKey: "angle90",
                    header: "90°",
                    cell: (row: any) => (
                        <input
                            type="number"
                            step="0.01"
                            value={row.angle90 ?? 0}
                            onChange={(e) => handleChange("angle90", e.target.value)}
                            className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                        />
                    ),
                },
                {
                    accessorKey: "angle180",
                    header: "180°",
                    cell: (row: any) => (
                        <input
                            type="number"
                            step="0.01"
                            value={row.angle180 ?? 0}
                            onChange={(e) => handleChange("angle180", e.target.value)}
                            className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                        />
                    ),
                },
                {
                    accessorKey: "angle270",
                    header: "270°",
                    cell: (row: any) => (
                        <input
                            type="number"
                            step="0.01"
                            value={row.angle270 ?? 0}
                            onChange={(e) => handleChange("angle270", e.target.value)}
                            className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                        />
                    ),
                },
            ],
        },
        {
            accessorKey: "testMethod",
            header: "시험방법",
            cell: (row: any) => (
                <div className="w-full border border-gray-300 rounded">
                    <MySelect
                        value={row.testMethod || ""}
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
            cell: (row: any) => (
                <div className="w-full border border-gray-300 rounded">
                    <MySelect
                        value={row.allowableLimit || ""}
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
            cell: (row: any) => (
                <div className="w-full border border-gray-300 rounded">
                    <MySelect
                        value={row.testResult || ""}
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
            <SimpleTable columns={columns} data={[formData]} />
        </div>
    );
}