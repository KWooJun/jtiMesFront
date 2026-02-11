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
    { label: "Armature", value: "Armature" }, { label: "Field", value: "Field" },
];

const extractValue = (value: any): string => {
    if (typeof value === "object" && value?.target?.value) return value.target.value;
    return value;
};

interface LoadItem { loadId: number; loadName: string; loadValue: number; }
export interface LoadFormData { loadList: LoadItem[]; loadTestId: number; loadTestMethod: string; loadAllowLimit: string; loadTestResult: string; }
export interface LoadRef { getFormData: () => LoadFormData; }

const DEFAULT_LOAD: LoadFormData = {
    loadList: [
        { loadId: 0, loadName: "", loadValue: 0 }, { loadId: 0, loadName: "", loadValue: 0 },
        { loadId: 0, loadName: "", loadValue: 0 }, { loadId: 0, loadName: "", loadValue: 0 },
    ],
    loadTestId: 0, loadTestMethod: "", loadAllowLimit: "", loadTestResult: "",
};

const Load = forwardRef<LoadRef>((_, ref) => {
    const { selectedRow } = useInspectionPage();
    const [formData, setFormData] = useState<LoadFormData>({ ...DEFAULT_LOAD });

    const { data } = useSWR<ElectricType>(
        selectedRow ? `/api/delivery/delivery-inspection/electro/${selectedRow.id}` : null, fetcher.get,
    );

    useEffect(() => {
        if (data) {
            const list = data.loadList ?? [];
            const paddedList: LoadItem[] = [];
            for (let i = 0; i < 4; i++) paddedList.push(list[i] ?? { loadId: 0, loadName: "", loadValue: 0 });
            setFormData({ loadList: paddedList, loadTestId: data.loadTestId ?? 0, loadTestMethod: data.loadTestMethod ?? "", loadAllowLimit: data.loadAllowLimit ?? "", loadTestResult: data.loadTestResult ?? "" });
        } else {
            setFormData({ ...DEFAULT_LOAD });
        }
    }, [data]);

    useImperativeHandle(ref, () => ({ getFormData: () => formData }), [formData]);

    const { data: testMethodData } = useSWR<CodeOption[]>("/api/receiving/inspection/test-method", fetcher.get);
    const { data: allowableLimitData } = useSWR<CodeOption[]>("/api/receiving/inspection/allowable-limit", fetcher.get);
    const testMethodSelectOptions = useMemo(() => testMethodData?.map(o => ({ label: o.codeName, value: o.codeName })) ?? [], [testMethodData]);
    const allowableLimitSelectOptions = useMemo(() => allowableLimitData?.map(o => ({ label: o.codeName, value: o.codeName })) ?? [], [allowableLimitData]);

    const updateLoadItem = useCallback((index: number, field: keyof LoadItem, value: any) => {
        const actualValue = field === "loadValue" ? (Number(value) || 0) : extractValue(value);
        setFormData(prev => {
            const newList = prev.loadList.map((item, i) => i === index ? { ...item, [field]: actualValue } : item);
            if (field === "loadName") {
                const pairedIndex = index < 2 ? index + 2 : index - 2;
                newList[pairedIndex] = { ...newList[pairedIndex], loadName: actualValue as string };
            }
            return { ...prev, loadList: newList };
        });
    }, []);
    const handleChange = useCallback((field: string, value: any) => {
        setFormData(prev => ({ ...prev, [field]: extractValue(value) }));
    }, []);

    const thClass = "border border-gray-300 px-2 py-1 bg-blue-100 text-center text-xs whitespace-pre-line font-normal";
    const tdClass = "border border-gray-300 px-2 py-1 text-center text-xs";

    return (
        <table className="w-full border-collapse text-xs">
            <thead>
            <tr><th colSpan={6} className={thClass}>부하</th></tr>
            <tr>
                <th className={thClass}><MySelect value={formData.loadList[0]?.loadName ?? ""} onChange={(v) => updateLoadItem(0, "loadName", v)} options={COLUMN_NAME_OPTIONS} placeholder="컬럼명" /></th>
                <th className={thClass}><MySelect value={formData.loadList[1]?.loadName ?? ""} onChange={(v) => updateLoadItem(1, "loadName", v)} options={COLUMN_NAME_OPTIONS} placeholder="컬럼명" /></th>
                <th className={thClass}>구분</th><th className={thClass}>시험방법</th><th className={thClass}>허용한도</th><th className={thClass}>시험결과</th>
            </tr>
            </thead>
            <tbody>
            <tr>
                <td className={tdClass}><input type="number" value={formData.loadList[0]?.loadValue ?? ""} onChange={(e) => updateLoadItem(0, "loadValue", e.target.value)} className="w-full px-2 py-1 border border-gray-300 rounded" /></td>
                <td className={tdClass}><input type="number" value={formData.loadList[1]?.loadValue ?? ""} onChange={(e) => updateLoadItem(1, "loadValue", e.target.value)} className="w-full px-2 py-1 border border-gray-300 rounded" /></td>
                <td className={tdClass}>전압</td>
                <td className={tdClass} rowSpan={2}><MySelect value={formData.loadTestMethod} onChange={(v) => handleChange("loadTestMethod", v)} options={testMethodSelectOptions} placeholder="선택" /></td>
                <td className={tdClass} rowSpan={2}><MySelect value={formData.loadAllowLimit} onChange={(v) => handleChange("loadAllowLimit", v)} options={allowableLimitSelectOptions} placeholder="선택" /></td>
                <td className={tdClass} rowSpan={2}><MySelect value={formData.loadTestResult} onChange={(v) => handleChange("loadTestResult", v)} options={TEST_RESULT_OPTIONS} placeholder="선택" /></td>
            </tr>
            <tr>
                <td className={tdClass}><input type="number" value={formData.loadList[2]?.loadValue ?? ""} onChange={(e) => updateLoadItem(2, "loadValue", e.target.value)} className="w-full px-2 py-1 border border-gray-300 rounded" /></td>
                <td className={tdClass}><input type="number" value={formData.loadList[3]?.loadValue ?? ""} onChange={(e) => updateLoadItem(3, "loadValue", e.target.value)} className="w-full px-2 py-1 border border-gray-300 rounded" /></td>
                <td className={tdClass}>전류</td>
            </tr>
            </tbody>
        </table>
    );
});

Load.displayName = "Load";
export default Load;