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
const UNIT_OPTIONS = [
    { label: "Ω", value: "Ω" }, { label: "MΩ", value: "MΩ" }, { label: "GΩ", value: "GΩ" },
];

const extractValue = (value: any): string => {
    if (typeof value === "object" && value?.target?.value) return value.target.value;
    return value;
};

interface IndexItem { indexId: number; indexName: string; indexValue: number; indexUnit: string; }
export interface IndexFormData { indexList: IndexItem[]; indexTestId: number; indexTestMethod: string; indexAllowLimit: string; indexTestResult: string; }
export interface IndexRef { getFormData: () => IndexFormData; }

const DEFAULT_INDEX: IndexFormData = {
    indexList: [
        { indexId: 0, indexName: "1 min", indexValue: 0, indexUnit: "" },
        { indexId: 0, indexName: "10 min", indexValue: 0, indexUnit: "" },
        { indexId: 0, indexName: "PI", indexValue: 0, indexUnit: "" },
    ],
    indexTestId: 0, indexTestMethod: "", indexAllowLimit: "", indexTestResult: "",
};

const Index = forwardRef<IndexRef>((_, ref) => {
    const { selectedRow } = useInspectionPage();
    const [formData, setFormData] = useState<IndexFormData>({ ...DEFAULT_INDEX });

    const { data } = useSWR<ElectricType>(
        selectedRow ? `/api/delivery/delivery-inspection/electro/${selectedRow.id}` : null, fetcher.get,
    );

    useEffect(() => {
        if (data) {
            const list = data.indexList ?? [];
            const paddedList: IndexItem[] = [];
            for (let i = 0; i < 3; i++) paddedList.push(list[i] ?? { indexId: 0, indexName: "", indexValue: 0, indexUnit: "" });
            setFormData({ indexList: paddedList, indexTestId: data.indexTestId ?? 0, indexTestMethod: data.indexTestMethod ?? "", indexAllowLimit: data.indexAllowLimit ?? "", indexTestResult: data.indexTestResult ?? "" });
        } else {
            setFormData({ ...DEFAULT_INDEX });
        }
    }, [data]);

    useImperativeHandle(ref, () => ({ getFormData: () => formData }), [formData]);

    const { data: testMethodData } = useSWR<CodeOption[]>("/api/receiving/inspection/test-method", fetcher.get);
    const { data: allowableLimitData } = useSWR<CodeOption[]>("/api/receiving/inspection/allowable-limit", fetcher.get);
    const testMethodSelectOptions = useMemo(() => testMethodData?.map(o => ({ label: o.codeName, value: o.codeName })) ?? [], [testMethodData]);
    const allowableLimitSelectOptions = useMemo(() => allowableLimitData?.map(o => ({ label: o.codeName, value: o.codeName })) ?? [], [allowableLimitData]);

    const handleIndexChange = useCallback((index: number, field: keyof IndexItem, value: any) => {
        const actualValue = field === "indexValue" ? (Number(value) || 0) : extractValue(value);
        setFormData(prev => ({ ...prev, indexList: prev.indexList.map((item, i) => i === index ? { ...item, [field]: actualValue } : item) }));
    }, []);
    const handleChange = useCallback((field: string, value: any) => {
        setFormData(prev => ({ ...prev, [field]: extractValue(value) }));
    }, []);

    const transformedData = [formData];
    const columns = [
        {
            header: "성극지수",
            columns: [
                { accessorKey: "col0", header: "1 min", cell: () => (
                        <div className="flex gap-1">
                            <input type="number" value={formData.indexList[0]?.indexValue ?? ""} onChange={(e) => handleIndexChange(0, "indexValue", e.target.value)} className="flex-1 px-2 py-1 border border-gray-300 rounded" placeholder="값" />
                            <MySelect value={formData.indexList[0]?.indexUnit ?? ""} onChange={(v) => handleIndexChange(0, "indexUnit", v)} options={UNIT_OPTIONS} placeholder="단위" />
                        </div>
                    )},
                { accessorKey: "col1", header: "10 min", cell: () => (
                        <div className="flex gap-1">
                            <input type="number" value={formData.indexList[1]?.indexValue ?? ""} onChange={(e) => handleIndexChange(1, "indexValue", e.target.value)} className="flex-1 px-2 py-1 border border-gray-300 rounded" placeholder="값" />
                            <MySelect value={formData.indexList[1]?.indexUnit ?? ""} onChange={(v) => handleIndexChange(1, "indexUnit", v)} options={UNIT_OPTIONS} placeholder="단위" />
                        </div>
                    )},
                { accessorKey: "col2", header: "PI", cell: () => (
                        <div className="flex gap-1">
                            <input type="number" value={formData.indexList[2]?.indexValue ?? ""} onChange={(e) => handleIndexChange(2, "indexValue", e.target.value)} className="flex-1 px-2 py-1 border border-gray-300 rounded" placeholder="값" />
                            <MySelect value={formData.indexList[2]?.indexUnit ?? ""} onChange={(v) => handleIndexChange(2, "indexUnit", v)} options={UNIT_OPTIONS} placeholder="단위" />
                        </div>
                    )},
                { accessorKey: "indexTestMethod", header: "시험방법", cell: () => <MySelect value={formData.indexTestMethod} onChange={(v) => handleChange("indexTestMethod", v)} options={testMethodSelectOptions} placeholder="선택" /> },
                { accessorKey: "indexAllowLimit", header: "허용한도", cell: () => <MySelect value={formData.indexAllowLimit} onChange={(v) => handleChange("indexAllowLimit", v)} options={allowableLimitSelectOptions} placeholder="선택" /> },
                { accessorKey: "indexTestResult", header: "시험결과", cell: () => <MySelect value={formData.indexTestResult} onChange={(v) => handleChange("indexTestResult", v)} options={TEST_RESULT_OPTIONS} placeholder="선택" /> },
            ],
        },
    ];

    return <SimpleTable columns={columns} data={transformedData} />;
});

Index.displayName = "Index";
export default Index;