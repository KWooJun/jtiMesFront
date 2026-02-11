"use client";

import SimpleTable from "@/components/ui/simpleTable";
import useSWR from "swr";
import { useInspectionPage } from "../../../inspectionPageContext";
import { fetcher } from "@/libs/fetcher";
import { MachineType } from "../../../types";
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

export interface RoundnessFormData {
    roundnessId: number;
    value0: number; value90: number; value180: number; value270: number;
    roundnessTestMethod: string; roundnessAllowLimit: string; roundnessTestResult: string;
}
export interface RoundnessRef { getFormData: () => RoundnessFormData; }

const DEFAULT_DATA: RoundnessFormData = {
    roundnessId: 0,
    value0: 0, value90: 0, value180: 0, value270: 0,
    roundnessTestMethod: "", roundnessAllowLimit: "", roundnessTestResult: "",
};

const Roundness = forwardRef<RoundnessRef>((_, ref) => {
    const { selectedRow } = useInspectionPage();
    const [formData, setFormData] = useState<RoundnessFormData>({ ...DEFAULT_DATA });

    const { data } = useSWR<MachineType>(
        selectedRow ? `/api/delivery/delivery-inspection/machine/${selectedRow.id}` : null, fetcher.get,
    );

    useEffect(() => {
        if (data) {
            setFormData({
                roundnessId: data.roundnessId ?? 0,
                value0: data.value0 ?? 0, value90: data.value90 ?? 0, value180: data.value180 ?? 0, value270: data.value270 ?? 0,
                roundnessTestMethod: data.roundnessTestMethod ?? "", roundnessAllowLimit: data.roundnessAllowLimit ?? "", roundnessTestResult: data.roundnessTestResult ?? "",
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
            header: "진원도",
            columns: [
                { accessorKey: "value0", header: "0º", cell: () => <input type="number" value={formData.value0} onChange={(e) => setFormData(prev => ({ ...prev, value0: Number(e.target.value) }))} className="w-full px-2 py-1 border border-gray-300 rounded" /> },
                { accessorKey: "value90", header: "90º", cell: () => <input type="number" value={formData.value90} onChange={(e) => setFormData(prev => ({ ...prev, value90: Number(e.target.value) }))} className="w-full px-2 py-1 border border-gray-300 rounded" /> },
                { accessorKey: "value180", header: "180º", cell: () => <input type="number" value={formData.value180} onChange={(e) => setFormData(prev => ({ ...prev, value180: Number(e.target.value) }))} className="w-full px-2 py-1 border border-gray-300 rounded" /> },
                { accessorKey: "value270", header: "270º", cell: () => <input type="number" value={formData.value270} onChange={(e) => setFormData(prev => ({ ...prev, value270: Number(e.target.value) }))} className="w-full px-2 py-1 border border-gray-300 rounded" /> },
                { accessorKey: "roundnessTestMethod", header: "시험방법", cell: () => <MySelect value={formData.roundnessTestMethod} onChange={(v) => handleChange("roundnessTestMethod", v)} options={testMethodSelectOptions} placeholder="선택" /> },
                { accessorKey: "roundnessAllowLimit", header: "허용한도", cell: () => <MySelect value={formData.roundnessAllowLimit} onChange={(v) => handleChange("roundnessAllowLimit", v)} options={allowableLimitSelectOptions} placeholder="선택" /> },
                { accessorKey: "roundnessTestResult", header: "시험결과", cell: () => <MySelect value={formData.roundnessTestResult} onChange={(v) => handleChange("roundnessTestResult", v)} options={TEST_RESULT_OPTIONS} placeholder="선택" /> },
            ],
        },
    ];

    return <SimpleTable columns={columns} data={transformedData} />;
});

Roundness.displayName = "Roundness";
export default Roundness;