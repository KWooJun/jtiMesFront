"use client";

import SimpleTable from "@/components/ui/simpleTable";
import useSWR from "swr";
import { useInspectionPage } from "../../../inspectionPageContext";
import { fetcher } from "@/libs/fetcher";
import { EtcType } from "../../../types";
import MySelect from "@/components/ui/input/mySelect";
import { useState, useEffect, useMemo, useCallback, forwardRef, useImperativeHandle } from "react";

interface CodeOption { id: number; code: string; codeName: string; }

const TEST_RESULT_OPTIONS = [
    { label: "GOOD (양호)", value: "GOOD (양호)" }, { label: "Fail (불량)", value: "Fail (불량)" },
];

const extractValue = (value: any): string => {
    if (typeof value === "object" && value?.target?.value) return value.target.value;
    return value;
};

export interface NoiseFormData {
    noiseValue: number;
    noiseTestMethod: string; noiseAllowLimit: string; noiseTestResult: string;
}
export interface NoiseRef { getFormData: () => NoiseFormData; }

const DEFAULT_DATA: NoiseFormData = {
    noiseValue: 0,
    noiseTestMethod: "", noiseAllowLimit: "", noiseTestResult: "",
};

const Noise = forwardRef<NoiseRef>((_, ref) => {
    const { selectedRow } = useInspectionPage();
    const [formData, setFormData] = useState<NoiseFormData>({ ...DEFAULT_DATA });

    const { data } = useSWR<EtcType>(
        selectedRow ? `/api/delivery/delivery-inspection/etc/${selectedRow.id}` : null, fetcher.get,
    );

    useEffect(() => {
        if (data) {
            setFormData({
                noiseValue: data.noiseValue ?? 0,
                noiseTestMethod: data.noiseTestMethod ?? "", noiseAllowLimit: data.noiseAllowLimit ?? "", noiseTestResult: data.noiseTestResult ?? "",
            });
        } else {
            setFormData({ ...DEFAULT_DATA });
        }
    }, [data]);

    useImperativeHandle(ref, () => ({ getFormData: () => formData }), [formData]);

    const { data: testMethodData } = useSWR<CodeOption[]>("/api/receiving/inspection/test-method", fetcher.get);
    const { data: allowableLimitData } = useSWR<CodeOption[]>("/api/receiving/inspection/allowable-limit", fetcher.get);
    const testMethodSelectOptions = useMemo(() => testMethodData?.map(o => ({ label: o.codeName, value: o.codeName })) ?? [], [testMethodData]);
    const allowableLimitSelectOptions = useMemo(() => allowableLimitData?.map(o => ({ label: o.codeName, value: o.codeName })) ?? [], [allowableLimitData]);

    const handleChange = useCallback((field: string, value: any) => {
        setFormData(prev => ({ ...prev, [field]: extractValue(value) }));
    }, []);

    const transformedData = [formData];
    const columns = [
        {
            header: "소음",
            columns: [
                { accessorKey: "noiseValue", header: "dB", cell: () => <input type="number" value={formData.noiseValue} onChange={(e) => setFormData(prev => ({ ...prev, noiseValue: Number(e.target.value) }))} className="w-full px-2 py-1 border border-gray-300 rounded" /> },
                { accessorKey: "noiseTestMethod", header: "시험방법", cell: () => <MySelect value={formData.noiseTestMethod} onChange={(v) => handleChange("noiseTestMethod", v)} options={testMethodSelectOptions} placeholder="선택" /> },
                { accessorKey: "noiseAllowLimit", header: "허용한도", cell: () => <MySelect value={formData.noiseAllowLimit} onChange={(v) => handleChange("noiseAllowLimit", v)} options={allowableLimitSelectOptions} placeholder="선택" /> },
                { accessorKey: "noiseTestResult", header: "시험결과", cell: () => <MySelect value={formData.noiseTestResult} onChange={(v) => handleChange("noiseTestResult", v)} options={TEST_RESULT_OPTIONS} placeholder="선택" /> },
            ],
        },
    ];

    return <SimpleTable columns={columns} data={transformedData} />;
});

Noise.displayName = "Noise";
export default Noise;