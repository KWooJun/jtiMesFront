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
    { label: "R-S", value: "R-S" }, { label: "S-T", value: "S-T" }, { label: "T-R", value: "T-R" },
    { label: "Field", value: "Field" }, { label: "Interpole+ Compansation", value: "Interpole+ Compansation" }, { label: "Armature", value: "Armature" },
];
const UNIT_OPTIONS = [
    { label: "Ω", value: "Ω" }, { label: "mΩ", value: "mΩ" }, { label: "kΩ", value: "kΩ" },
];

const extractValue = (value: any): string => {
    if (typeof value === "object" && value?.target?.value) return value.target.value;
    return value;
};

interface WindItem { windId: number; windName: string; windValue: number; windUnit: string; }
export interface WindFormData { windList: WindItem[]; windTestId: number; windTestMethod: string; windAllowLimit: string; windTestResult: string; }
export interface WindRef { getFormData: () => WindFormData; }

const DEFAULT_WIND: WindFormData = {
    windList: [
        { windId: 0, windName: "", windValue: 0, windUnit: "" },
        { windId: 0, windName: "", windValue: 0, windUnit: "" },
        { windId: 0, windName: "", windValue: 0, windUnit: "" },
    ],
    windTestId: 0, windTestMethod: "", windAllowLimit: "", windTestResult: "",
};

const Wind = forwardRef<WindRef>((_, ref) => {
    const { selectedRow } = useInspectionPage();
    const [formData, setFormData] = useState<WindFormData>({ ...DEFAULT_WIND });

    const { data } = useSWR<ElectricType>(
        selectedRow ? `/api/delivery/delivery-inspection/electro/${selectedRow.id}` : null, fetcher.get,
    );

    useEffect(() => {
        if (data) {
            const list = data.windList ?? [];
            const paddedList: WindItem[] = [];
            for (let i = 0; i < 3; i++) paddedList.push(list[i] ?? { windId: 0, windName: "", windValue: 0, windUnit: "" });
            setFormData({ windList: paddedList, windTestId: data.windTestId ?? 0, windTestMethod: data.windTestMethod ?? "", windAllowLimit: data.windAllowLimit ?? "", windTestResult: data.windTestResult ?? "" });
        } else {
            setFormData({ ...DEFAULT_WIND });
        }
    }, [data]);

    useImperativeHandle(ref, () => ({ getFormData: () => formData }), [formData]);

    const { data: testMethodData } = useSWR<CodeOption[]>("/api/receiving/inspection/test-method", fetcher.get);
    const { data: allowableLimitData } = useSWR<CodeOption[]>("/api/receiving/inspection/allowable-limit", fetcher.get);
    const testMethodSelectOptions = useMemo(() => testMethodData?.map(o => ({ label: o.codeName, value: o.codeName })) ?? [], [testMethodData]);
    const allowableLimitSelectOptions = useMemo(() => allowableLimitData?.map(o => ({ label: o.codeName, value: o.codeName })) ?? [], [allowableLimitData]);

    const updateWindItem = useCallback((index: number, field: keyof WindItem, value: any) => {
        const actualValue = field === "windValue" ? (Number(value) || 0) : extractValue(value);
        setFormData(prev => ({ ...prev, windList: prev.windList.map((item, i) => i === index ? { ...item, [field]: actualValue } : item) }));
    }, []);
    const handleChange = useCallback((field: string, value: any) => {
        setFormData(prev => ({ ...prev, [field]: extractValue(value) }));
    }, []);

    const thClass = "border border-gray-300 px-2 py-1 bg-blue-100 text-center text-xs whitespace-pre-line font-normal";
    const tdClass = "border border-gray-300 px-2 py-1 text-center text-xs";

    return (
        <table className="w-full border-collapse text-xs">
            <thead>
            <tr><th colSpan={6} className={thClass}>권선저항</th></tr>
            <tr>
                {[0, 1, 2].map(idx => (
                    <th key={idx} className={thClass}>
                        <MySelect value={formData.windList[idx]?.windName ?? ""} onChange={(v) => updateWindItem(idx, "windName", v)} options={COLUMN_NAME_OPTIONS} placeholder="컬럼명" />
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
                            <input type="number" value={formData.windList[idx]?.windValue ?? ""} onChange={(e) => updateWindItem(idx, "windValue", e.target.value)} className="flex-1 px-2 py-1 border border-gray-300 rounded" placeholder="값" />
                            <MySelect value={formData.windList[idx]?.windUnit ?? ""} onChange={(v) => updateWindItem(idx, "windUnit", v)} options={UNIT_OPTIONS} placeholder="단위" />
                        </div>
                    </td>
                ))}
                <td className={tdClass}><MySelect value={formData.windTestMethod} onChange={(v) => handleChange("windTestMethod", v)} options={testMethodSelectOptions} placeholder="선택" /></td>
                <td className={tdClass}><MySelect value={formData.windAllowLimit} onChange={(v) => handleChange("windAllowLimit", v)} options={allowableLimitSelectOptions} placeholder="선택" /></td>
                <td className={tdClass}><MySelect value={formData.windTestResult} onChange={(v) => handleChange("windTestResult", v)} options={TEST_RESULT_OPTIONS} placeholder="선택" /></td>
            </tr>
            </tbody>
        </table>
    );
});

Wind.displayName = "Wind";
export default Wind;