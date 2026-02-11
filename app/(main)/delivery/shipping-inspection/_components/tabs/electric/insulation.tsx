"use client";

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
const COLUMN_NAME_OPTIONS = [
    { label: "Field", value: "Field" }, { label: "Interpole+ Compansation", value: "Interpole+ Compansation" }, { label: "Armature", value: "Armature" },
];
const UNIT_OPTIONS = [
    { label: "Ω", value: "Ω" }, { label: "MΩ", value: "MΩ" }, { label: "GΩ", value: "GΩ" },
];

const extractValue = (value: any): string => {
    if (typeof value === "object" && value?.target?.value) return value.target.value;
    return value;
};

interface InsulationItem { insulationId: number; insulationName: string; insulationValue: number; insulationUnit: string; }
export interface InsulationFormData { insulationList: InsulationItem[]; insulationTestId: number; insulationTestMethod: string; insulationAllowLimit: string; insulationTestResult: string; }
export interface InsulationRef { getFormData: () => InsulationFormData; }

const DEFAULT_INSULATION: InsulationFormData = {
    insulationList: [
        { insulationId: 0, insulationName: "", insulationValue: 0, insulationUnit: "" },
        { insulationId: 0, insulationName: "", insulationValue: 0, insulationUnit: "" },
        { insulationId: 0, insulationName: "", insulationValue: 0, insulationUnit: "" },
    ],
    insulationTestId: 0, insulationTestMethod: "", insulationAllowLimit: "", insulationTestResult: "",
};

const Insulation = forwardRef<InsulationRef>((_, ref) => {
    const { selectedRow } = useInspectionPage();
    const [formData, setFormData] = useState<InsulationFormData>({ ...DEFAULT_INSULATION });

    const { data } = useSWR<ElectricType>(
        selectedRow ? `/api/delivery/delivery-inspection/electro/${selectedRow.id}` : null, fetcher.get,
    );

    useEffect(() => {
        if (data) {
            const list = data.insulationList ?? [];
            const paddedList: InsulationItem[] = [];
            for (let i = 0; i < 3; i++) paddedList.push(list[i] ?? { insulationId: 0, insulationName: "", insulationValue: 0, insulationUnit: "" });
            setFormData({ insulationList: paddedList, insulationTestId: data.insulationTestId ?? 0, insulationTestMethod: data.insulationTestMethod ?? "", insulationAllowLimit: data.insulationAllowLimit ?? "", insulationTestResult: data.insulationTestResult ?? "" });
        } else {
            setFormData({ ...DEFAULT_INSULATION });
        }
    }, [data]);

    useImperativeHandle(ref, () => ({ getFormData: () => formData }), [formData]);

    const { data: testMethodData } = useSWR<CodeOption[]>("/api/receiving/inspection/test-method", fetcher.get);
    const { data: allowableLimitData } = useSWR<CodeOption[]>("/api/receiving/inspection/allowable-limit", fetcher.get);
    const testMethodSelectOptions = useMemo(() => testMethodData?.map(o => ({ label: o.codeName, value: o.codeName })) ?? [], [testMethodData]);
    const allowableLimitSelectOptions = useMemo(() => allowableLimitData?.map(o => ({ label: o.codeName, value: o.codeName })) ?? [], [allowableLimitData]);

    const updateItem = useCallback((index: number, field: keyof InsulationItem, value: any) => {
        const actualValue = field === "insulationValue" ? (Number(value) || 0) : extractValue(value);
        setFormData(prev => ({ ...prev, insulationList: prev.insulationList.map((item, i) => i === index ? { ...item, [field]: actualValue } : item) }));
    }, []);
    const handleChange = useCallback((field: string, value: any) => {
        setFormData(prev => ({ ...prev, [field]: extractValue(value) }));
    }, []);

    const thClass = "border border-gray-300 px-2 py-1 bg-blue-100 text-center text-xs whitespace-pre-line font-normal";
    const tdClass = "border border-gray-300 px-2 py-1 text-center text-xs";

    return (
        <table className="w-full border-collapse text-xs">
            <thead>
            <tr><th colSpan={6} className={thClass}>절연저항</th></tr>
            <tr>
                {[0, 1, 2].map(idx => (
                    <th key={idx} className={thClass}>
                        <MySelect value={formData.insulationList[idx]?.insulationName ?? ""} onChange={(v) => updateItem(idx, "insulationName", v)} options={COLUMN_NAME_OPTIONS} placeholder="컬럼명" />
                    </th>
                ))}
                <th className={thClass}>시험방법</th><th className={thClass}>허용한도</th><th className={thClass}>시험결과</th>
            </tr>
            </thead>
            <tbody>
            <tr>
                {[0, 1, 2].map(idx => (
                    <td key={idx} className={tdClass}>
                        <div className="flex gap-1">
                            <input type="number" value={formData.insulationList[idx]?.insulationValue ?? ""} onChange={(e) => updateItem(idx, "insulationValue", e.target.value)} className="flex-1 px-2 py-1 border border-gray-300 rounded" placeholder="값" />
                            <MySelect value={formData.insulationList[idx]?.insulationUnit ?? ""} onChange={(v) => updateItem(idx, "insulationUnit", v)} options={UNIT_OPTIONS} placeholder="단위" />
                        </div>
                    </td>
                ))}
                <td className={tdClass}><MySelect value={formData.insulationTestMethod} onChange={(v) => handleChange("insulationTestMethod", v)} options={testMethodSelectOptions} placeholder="선택" /></td>
                <td className={tdClass}><MySelect value={formData.insulationAllowLimit} onChange={(v) => handleChange("insulationAllowLimit", v)} options={allowableLimitSelectOptions} placeholder="선택" /></td>
                <td className={tdClass}><MySelect value={formData.insulationTestResult} onChange={(v) => handleChange("insulationTestResult", v)} options={TEST_RESULT_OPTIONS} placeholder="선택" /></td>
            </tr>
            </tbody>
        </table>
    );
});

Insulation.displayName = "Insulation";
export default Insulation;