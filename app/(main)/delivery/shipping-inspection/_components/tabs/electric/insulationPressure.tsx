"use client";

import SimpleTable from "@/components/ui/simpleTable";
import useSWR from "swr";
import { useInspectionPage } from "../../../inspectionPageContext";
import { fetcher } from "@/libs/fetcher";
import { ElectricType } from "../../../types";
import MySelect from "@/components/ui/input/mySelect";
import { useState, useEffect, useMemo, useCallback, forwardRef, useImperativeHandle } from "react";

interface CodeOption { id: number; code: string; codeName: string; }

const TEST_RESULT_OPTIONS = [
    { label: "GOOD (양호)", value: "GOOD (양호)" }, { label: "Corrosion (부식)", value: "Corrosion (부식)" }, { label: "Fail (불량)", value: "Fail (불량)" },
];

const extractValue = (value: any): string => {
    if (typeof value === "object" && value?.target?.value) return value.target.value;
    return value;
};

export interface InsulationPressureFormData { insulationPressureId: number; insulationPressureValue: number; insulationPressureTestMethod: string; insulationPressureAllowLimit: string; insulationPressureTestResult: string; }
export interface InsulationPressureRef { getFormData: () => InsulationPressureFormData; }

const DEFAULT_IP: InsulationPressureFormData = {
    insulationPressureId: 0, insulationPressureValue: 0, insulationPressureTestMethod: "", insulationPressureAllowLimit: "", insulationPressureTestResult: "",
};

const InsulationPressure = forwardRef<InsulationPressureRef>((_, ref) => {
    const { selectedRow } = useInspectionPage();
    const [formData, setFormData] = useState<InsulationPressureFormData>({ ...DEFAULT_IP });

    const { data } = useSWR<ElectricType>(
        selectedRow ? `/api/delivery/delivery-inspection/electro/${selectedRow.id}` : null, fetcher.get,
    );

    useEffect(() => {
        if (data) {
            setFormData({
                insulationPressureId: data.insulationPressureId ?? 0,
                insulationPressureValue: data.insulationPressureValue ?? 0,
                insulationPressureTestMethod: data.insulationPressureTestMethod ?? "",
                insulationPressureAllowLimit: data.insulationPressureAllowLimit ?? "",
                insulationPressureTestResult: data.insulationPressureTestResult ?? "",
            });
        } else {
            setFormData({ ...DEFAULT_IP });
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
            header: "절연내압",
            columns: [
                { accessorKey: "insulationPressureValue", header: "값", cell: () => <input type="number" value={formData.insulationPressureValue} onChange={(e) => setFormData(prev => ({ ...prev, insulationPressureValue: Number(e.target.value) }))} className="w-full px-2 py-1 border border-gray-300 rounded" /> },
                { accessorKey: "insulationPressureTestMethod", header: "시험방법", cell: () => <MySelect value={formData.insulationPressureTestMethod} onChange={(v) => handleChange("insulationPressureTestMethod", v)} options={testMethodSelectOptions} placeholder="선택" /> },
                { accessorKey: "insulationPressureAllowLimit", header: "허용한도", cell: () => <MySelect value={formData.insulationPressureAllowLimit} onChange={(v) => handleChange("insulationPressureAllowLimit", v)} options={allowableLimitSelectOptions} placeholder="선택" /> },
                { accessorKey: "insulationPressureTestResult", header: "시험결과", cell: () => <MySelect value={formData.insulationPressureTestResult} onChange={(v) => handleChange("insulationPressureTestResult", v)} options={TEST_RESULT_OPTIONS} placeholder="선택" /> },
            ],
        },
    ];

    return <SimpleTable columns={columns} data={transformedData} />;
});

InsulationPressure.displayName = "InsulationPressure";
export default InsulationPressure;