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

export interface BearingSensorFormData {
    bearingId: number;
    btd1: number; btd2: number;
    bearingTestMethod: string; bearingAllowLimit: string; bearingTestResult: string;
}
export interface BearingSensorRef { getFormData: () => BearingSensorFormData; }

const DEFAULT_DATA: BearingSensorFormData = {
    bearingId: 0,
    btd1: 0, btd2: 0,
    bearingTestMethod: "", bearingAllowLimit: "", bearingTestResult: "",
};

const BearingSensor = forwardRef<BearingSensorRef>((_, ref) => {
    const { selectedRow } = useInspectionPage();
    const [formData, setFormData] = useState<BearingSensorFormData>({ ...DEFAULT_DATA });

    const { data } = useSWR<TempType>(
        selectedRow ? `/api/delivery/delivery-inspection/temp/${selectedRow.id}` : null, fetcher.get,
    );

    useEffect(() => {
        if (data) {
            setFormData({
                bearingId: data.bearingId ?? 0,
                btd1: data.btd1 ?? 0, btd2: data.btd2 ?? 0,
                bearingTestMethod: data.bearingTestMethod ?? "", bearingAllowLimit: data.bearingAllowLimit ?? "", bearingTestResult: data.bearingTestResult ?? "",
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
            header: "베어링온도센서",
            columns: [
                { accessorKey: "btd1", header: "B.T.D 1", cell: () => <input type="number" value={formData.btd1} onChange={(e) => setFormData(prev => ({ ...prev, btd1: Number(e.target.value) }))} className="w-full px-2 py-1 border border-gray-300 rounded" /> },
                { accessorKey: "btd2", header: "B.T.D 2", cell: () => <input type="number" value={formData.btd2} onChange={(e) => setFormData(prev => ({ ...prev, btd2: Number(e.target.value) }))} className="w-full px-2 py-1 border border-gray-300 rounded" /> },
                { accessorKey: "bearingTestMethod", header: "시험방법", cell: () => <MySelect value={formData.bearingTestMethod} onChange={(v) => handleChange("bearingTestMethod", v)} options={testMethodSelectOptions} placeholder="선택" /> },
                { accessorKey: "bearingAllowLimit", header: "허용한도", cell: () => <MySelect value={formData.bearingAllowLimit} onChange={(v) => handleChange("bearingAllowLimit", v)} options={allowableLimitSelectOptions} placeholder="선택" /> },
                { accessorKey: "bearingTestResult", header: "시험결과", cell: () => <MySelect value={formData.bearingTestResult} onChange={(v) => handleChange("bearingTestResult", v)} options={TEST_RESULT_OPTIONS} placeholder="선택" /> },
            ],
        },
    ];

    return <SimpleTable columns={columns} data={transformedData} />;
});

BearingSensor.displayName = "BearingSensor";
export default BearingSensor;