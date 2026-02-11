"use client";

import SimpleTable from "@/components/ui/simpleTable";
import useSWR from "swr";
import { useInspectionPage } from "../../../inspectionPageContext";
import { fetcher } from "@/libs/fetcher";
import { TempType } from "../../../types";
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

export interface WindSensorFormData {
    windId: number;
    rtd1: number; rtd2: number; rtd3: number; rtd4: number; rtd5: number;
    rtd6: number; rtd7: number; rtd8: number; rtd9: number; rtd10: number;
    windTestMethod: string; windAllowLimit: string; windTestResult: string;
}
export interface WindSensorRef { getFormData: () => WindSensorFormData; }

const DEFAULT_DATA: WindSensorFormData = {
    windId: 0,
    rtd1: 0, rtd2: 0, rtd3: 0, rtd4: 0, rtd5: 0,
    rtd6: 0, rtd7: 0, rtd8: 0, rtd9: 0, rtd10: 0,
    windTestMethod: "", windAllowLimit: "", windTestResult: "",
};

const WindSensor = forwardRef<WindSensorRef>((_, ref) => {
    const { selectedRow } = useInspectionPage();
    const [formData, setFormData] = useState<WindSensorFormData>({ ...DEFAULT_DATA });

    const { data } = useSWR<TempType>(
        selectedRow ? `/api/delivery/delivery-inspection/temp/${selectedRow.id}` : null, fetcher.get,
    );

    useEffect(() => {
        if (data) {
            setFormData({
                windId: data.windId ?? 0,
                rtd1: data.rtd1 ?? 0, rtd2: data.rtd2 ?? 0, rtd3: data.rtd3 ?? 0, rtd4: data.rtd4 ?? 0, rtd5: data.rtd5 ?? 0,
                rtd6: data.rtd6 ?? 0, rtd7: data.rtd7 ?? 0, rtd8: data.rtd8 ?? 0, rtd9: data.rtd9 ?? 0, rtd10: data.rtd10 ?? 0,
                windTestMethod: data.windTestMethod ?? "", windAllowLimit: data.windAllowLimit ?? "", windTestResult: data.windTestResult ?? "",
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

    const rtdFields = Array.from({ length: 10 }, (_, i) => `rtd${i + 1}` as keyof WindSensorFormData);

    const transformedData = [formData];
    const columns = [
        {
            header: "권선온도센서",
            columns: [
                ...rtdFields.map((field, i) => ({
                    accessorKey: field,
                    header: `R.T.D ${i + 1}`,
                    cell: () => (
                        <input type="number" value={formData[field]} onChange={(e) => setFormData(prev => ({ ...prev, [field]: Number(e.target.value) }))} className="w-full px-2 py-1 border border-gray-300 rounded" />
                    ),
                })),
                { accessorKey: "windTestMethod", header: "시험방법", cell: () => <MySelect value={formData.windTestMethod} onChange={(v) => handleChange("windTestMethod", v)} options={testMethodSelectOptions} placeholder="선택" /> },
                { accessorKey: "windAllowLimit", header: "허용한도", cell: () => <MySelect value={formData.windAllowLimit} onChange={(v) => handleChange("windAllowLimit", v)} options={allowableLimitSelectOptions} placeholder="선택" /> },
                { accessorKey: "windTestResult", header: "시험결과", cell: () => <MySelect value={formData.windTestResult} onChange={(v) => handleChange("windTestResult", v)} options={TEST_RESULT_OPTIONS} placeholder="선택" /> },
            ],
        },
    ];

    return <SimpleTable columns={columns} data={transformedData} />;
});

WindSensor.displayName = "WindSensor";
export default WindSensor;