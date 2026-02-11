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
const UNIT_OPTIONS = [
    { label: "Ω", value: "Ω" }, { label: "MΩ", value: "MΩ" }, { label: "kΩ", value: "kΩ" },
];

const extractValue = (value: any): string => {
    if (typeof value === "object" && value?.target?.value) return value.target.value;
    return value;
};

export interface HeaterFormData {
    heaterWindId: number; heaterWindValue: number; heaterWindUnit: string; heaterWindTestMethod: string; heaterWindAllowLimit: string; heaterWindTestResult: string;
    heaterInsulationId: number; heaterInsulationValue: number; heaterInsulationUnit: string; heaterInsulationTestMethod: string; heaterInsulationAllowLimit: string; heaterInsulationTestResult: string;
}
export interface HeaterRef { getFormData: () => HeaterFormData; }

const DEFAULT_DATA: HeaterFormData = {
    heaterWindId: 0, heaterWindValue: 0, heaterWindUnit: "", heaterWindTestMethod: "", heaterWindAllowLimit: "", heaterWindTestResult: "",
    heaterInsulationId: 0, heaterInsulationValue: 0, heaterInsulationUnit: "", heaterInsulationTestMethod: "", heaterInsulationAllowLimit: "", heaterInsulationTestResult: "",
};

const Heater = forwardRef<HeaterRef>((_, ref) => {
    const { selectedRow } = useInspectionPage();
    const [formData, setFormData] = useState<HeaterFormData>({ ...DEFAULT_DATA });

    const { data } = useSWR<TempType>(
        selectedRow ? `/api/delivery/delivery-inspection/temp/${selectedRow.id}` : null, fetcher.get,
    );

    useEffect(() => {
        if (data) {
            setFormData({
                heaterWindId: data.heaterWindId ?? 0, heaterWindValue: data.heaterWindValue ?? 0, heaterWindUnit: data.heaterWindUnit ?? "",
                heaterWindTestMethod: data.heaterWindTestMethod ?? "", heaterWindAllowLimit: data.heaterWindAllowLimit ?? "", heaterWindTestResult: data.heaterWindTestResult ?? "",
                heaterInsulationId: data.heaterInsulationId ?? 0, heaterInsulationValue: data.heaterInsulationValue ?? 0, heaterInsulationUnit: data.heaterInsulationUnit ?? "",
                heaterInsulationTestMethod: data.heaterInsulationTestMethod ?? "", heaterInsulationAllowLimit: data.heaterInsulationAllowLimit ?? "", heaterInsulationTestResult: data.heaterInsulationTestResult ?? "",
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

    const transformedData = [
        { category: "권선저항", value: formData.heaterWindValue, unit: formData.heaterWindUnit, testMethod: formData.heaterWindTestMethod, allowLimit: formData.heaterWindAllowLimit, testResult: formData.heaterWindTestResult, prefix: "heaterWind" },
        { category: "절연저항", value: formData.heaterInsulationValue, unit: formData.heaterInsulationUnit, testMethod: formData.heaterInsulationTestMethod, allowLimit: formData.heaterInsulationAllowLimit, testResult: formData.heaterInsulationTestResult, prefix: "heaterInsulation" },
    ];

    const columns = [
        {
            header: "히터",
            columns: [
                { accessorKey: "category", header: "구분", cell: (row: any) => <div className="text-center">{row.category}</div> },
                { accessorKey: "value", header: "수치", cell: (row: any) => (
                        <div className="flex items-center gap-2">
                            <input type="number" value={row.value} onChange={(e) => setFormData(prev => ({ ...prev, [`${row.prefix}Value`]: Number(e.target.value) }))} className="flex-1 px-2 py-1 border border-gray-300 rounded" />
                            <MySelect value={row.unit} onChange={(v) => handleChange(`${row.prefix}Unit`, v)} options={UNIT_OPTIONS} placeholder="단위" />
                        </div>
                    )},
                { accessorKey: "testMethod", header: "시험방법", cell: (row: any) => <MySelect value={row.testMethod} onChange={(v) => handleChange(`${row.prefix}TestMethod`, v)} options={testMethodSelectOptions} placeholder="선택" /> },
                { accessorKey: "allowLimit", header: "허용한도", cell: (row: any) => <MySelect value={row.allowLimit} onChange={(v) => handleChange(`${row.prefix}AllowLimit`, v)} options={allowableLimitSelectOptions} placeholder="선택" /> },
                { accessorKey: "testResult", header: "시험결과", cell: (row: any) => <MySelect value={row.testResult} onChange={(v) => handleChange(`${row.prefix}TestResult`, v)} options={TEST_RESULT_OPTIONS} placeholder="선택" /> },
            ],
        },
    ];

    return <SimpleTable columns={columns} data={transformedData} />;
});

Heater.displayName = "Heater";
export default Heater;