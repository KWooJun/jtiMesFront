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
    { label: "GOOD (양호)", value: "GOOD (양호)" }, { label: "Fail (불량)", value: "Fail (불량)" },
];

const extractValue = (value: any): string => {
    if (typeof value === "object" && value?.target?.value) return value.target.value;
    return value;
};

export interface AxialVoltageFormData { axialId: number; driveEnd: number; nonDriveEnd: number; axialTestMethod: string; axialAllowLimit: string; axialTestResult: string; }
export interface AxialVoltageRef { getFormData: () => AxialVoltageFormData; }

const DEFAULT_AXIAL: AxialVoltageFormData = {
    axialId: 0, driveEnd: 0, nonDriveEnd: 0, axialTestMethod: "", axialAllowLimit: "", axialTestResult: "",
};

const AxialVoltage = forwardRef<AxialVoltageRef>((_, ref) => {
    const { selectedRow } = useInspectionPage();
    const [formData, setFormData] = useState<AxialVoltageFormData>({ ...DEFAULT_AXIAL });

    const { data } = useSWR<ElectricType>(
        selectedRow ? `/api/delivery/delivery-inspection/electro/${selectedRow.id}` : null, fetcher.get,
    );

    useEffect(() => {
        if (data) {
            setFormData({ axialId: data.axialId ?? 0, driveEnd: data.driveEnd ?? 0, nonDriveEnd: data.nonDriveEnd ?? 0, axialTestMethod: data.axialTestMethod ?? "", axialAllowLimit: data.axialAllowLimit ?? "", axialTestResult: data.axialTestResult ?? "" });
        } else {
            setFormData({ ...DEFAULT_AXIAL });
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
            header: "축전압",
            columns: [
                { accessorKey: "driveEnd", header: "Drive End", cell: () => <input type="number" value={formData.driveEnd} onChange={(e) => setFormData(prev => ({ ...prev, driveEnd: Number(e.target.value) }))} className="w-full px-2 py-1 border border-gray-300 rounded" /> },
                { accessorKey: "nonDriveEnd", header: "Non Drive End", cell: () => <input type="number" value={formData.nonDriveEnd} onChange={(e) => setFormData(prev => ({ ...prev, nonDriveEnd: Number(e.target.value) }))} className="w-full px-2 py-1 border border-gray-300 rounded" /> },
                { accessorKey: "axialTestMethod", header: "시험방법", cell: () => <MySelect value={formData.axialTestMethod} onChange={(v) => handleChange("axialTestMethod", v)} options={testMethodSelectOptions} placeholder="선택" /> },
                { accessorKey: "axialAllowLimit", header: "허용한도", cell: () => <MySelect value={formData.axialAllowLimit} onChange={(v) => handleChange("axialAllowLimit", v)} options={allowableLimitSelectOptions} placeholder="선택" /> },
                { accessorKey: "axialTestResult", header: "시험결과", cell: () => <MySelect value={formData.axialTestResult} onChange={(v) => handleChange("axialTestResult", v)} options={TEST_RESULT_OPTIONS} placeholder="선택" /> },
            ],
        },
    ];

    return <SimpleTable columns={columns} data={transformedData} />;
});

AxialVoltage.displayName = "AxialVoltage";
export default AxialVoltage;