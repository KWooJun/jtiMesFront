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
    { label: "R", value: "R" }, { label: "S", value: "S" }, { label: "T", value: "T" },
];

const extractValue = (value: any): string => {
    if (typeof value === "object" && value?.target?.value) return value.target.value;
    return value;
};

interface NoLoadItem { noLoadId: number; noLoadName: string; noLoadValue: number; }
export interface NoLoadFormData { noLoadList: NoLoadItem[]; noLoadTestId: number; noLoadTestMethod: string; noLoadAllowLimit: string; noLoadTestResult: string; }
export interface NoLoadRef { getFormData: () => NoLoadFormData; }

const ROWS = [
    { label: "전압", offset: 0 },
    { label: "전류", offset: 3 },
    { label: "속도", offset: 6 },
];

const defaultList = (): NoLoadItem[] => Array.from({ length: 9 }, () => ({ noLoadId: 0, noLoadName: "", noLoadValue: 0 }));

const DEFAULT_NOLOAD: NoLoadFormData = {
    noLoadList: defaultList(), noLoadTestId: 0, noLoadTestMethod: "", noLoadAllowLimit: "", noLoadTestResult: "",
};

const NoLoad = forwardRef<NoLoadRef>((_, ref) => {
    const { selectedRow } = useInspectionPage();
    const [formData, setFormData] = useState<NoLoadFormData>({ ...DEFAULT_NOLOAD, noLoadList: defaultList() });

    const { data } = useSWR<ElectricType>(
        selectedRow ? `/api/delivery/delivery-inspection/electro/${selectedRow.id}` : null, fetcher.get,
    );

    useEffect(() => {
        if (data) {
            const list = data.noLoadList ?? [];
            const paddedList: NoLoadItem[] = [];
            for (let i = 0; i < 9; i++) paddedList.push(list[i] ?? { noLoadId: 0, noLoadName: "", noLoadValue: 0 });
            setFormData({ noLoadList: paddedList, noLoadTestId: data.noLoadTestId ?? 0, noLoadTestMethod: data.noLoadTestMethod ?? "", noLoadAllowLimit: data.noLoadAllowLimit ?? "", noLoadTestResult: data.noLoadTestResult ?? "" });
        } else {
            setFormData({ ...DEFAULT_NOLOAD, noLoadList: defaultList() });
        }
    }, [data]);

    useImperativeHandle(ref, () => ({ getFormData: () => formData }), [formData]);

    const { data: testMethodData } = useSWR<CodeOption[]>("/api/receiving/inspection/test-method", fetcher.get);
    const { data: allowableLimitData } = useSWR<CodeOption[]>("/api/receiving/inspection/allowable-limit", fetcher.get);
    const testMethodSelectOptions = useMemo(() => testMethodData?.map(o => ({ label: o.codeName, value: o.codeName })) ?? [], [testMethodData]);
    const allowableLimitSelectOptions = useMemo(() => allowableLimitData?.map(o => ({ label: o.codeName, value: o.codeName })) ?? [], [allowableLimitData]);

    const updateItem = useCallback((index: number, field: keyof NoLoadItem, value: any) => {
        const actualValue = field === "noLoadValue" ? (Number(value) || 0) : extractValue(value);
        setFormData(prev => {
            const newList = [...prev.noLoadList];
            newList[index] = { ...newList[index], [field]: actualValue };
            if (field === "noLoadName") {
                const colIndex = index % 3;
                ROWS.forEach((_, rowIdx) => {
                    const syncIndex = rowIdx * 3 + colIndex;
                    if (syncIndex !== index) newList[syncIndex] = { ...newList[syncIndex], noLoadName: actualValue as string };
                });
            }
            return { ...prev, noLoadList: newList };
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
            <tr><th colSpan={7} className={thClass}>무부하</th></tr>
            <tr>
                {[0, 1, 2].map(colIdx => (
                    <th key={colIdx} className={thClass}>
                        <MySelect value={formData.noLoadList[colIdx]?.noLoadName ?? ""} onChange={(v) => updateItem(colIdx, "noLoadName", v)} options={COLUMN_NAME_OPTIONS} placeholder="컬럼명" />
                    </th>
                ))}
                <th className={thClass}>구분</th><th className={thClass}>시험방법</th><th className={thClass}>허용한도</th><th className={thClass}>시험결과</th>
            </tr>
            </thead>
            <tbody>
            {ROWS.map((row, rowIdx) => (
                <tr key={row.label}>
                    {[0, 1, 2].map(colIdx => {
                        const listIndex = row.offset + colIdx;
                        return (
                            <td key={colIdx} className={tdClass}>
                                <input type="number" value={formData.noLoadList[listIndex]?.noLoadValue ?? ""} onChange={(e) => updateItem(listIndex, "noLoadValue", e.target.value)} className="w-full px-2 py-1 border border-gray-300 rounded" />
                            </td>
                        );
                    })}
                    <td className={tdClass}>{row.label}</td>
                    {rowIdx === 0 && (
                        <>
                            <td className={tdClass} rowSpan={3}><MySelect value={formData.noLoadTestMethod} onChange={(v) => handleChange("noLoadTestMethod", v)} options={testMethodSelectOptions} placeholder="선택" /></td>
                            <td className={tdClass} rowSpan={3}><MySelect value={formData.noLoadAllowLimit} onChange={(v) => handleChange("noLoadAllowLimit", v)} options={allowableLimitSelectOptions} placeholder="선택" /></td>
                            <td className={tdClass} rowSpan={3}><MySelect value={formData.noLoadTestResult} onChange={(v) => handleChange("noLoadTestResult", v)} options={TEST_RESULT_OPTIONS} placeholder="선택" /></td>
                        </>
                    )}
                </tr>
            ))}
            </tbody>
        </table>
    );
});

NoLoad.displayName = "NoLoad";
export default NoLoad;