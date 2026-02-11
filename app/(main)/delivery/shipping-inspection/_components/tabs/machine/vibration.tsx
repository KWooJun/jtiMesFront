"use client";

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

export interface VibrationFormData {
    vibrationId: number;
    amplitudeH: number; amplitudeV: number; amplitudeS: number;
    speedH: number; speedV: number; speedS: number;
    nonAmplitudeH: number; nonAmplitudeV: number; nonAmplitudeS: number;
    nonSpeedH: number; nonSpeedV: number; nonSpeedS: number;
    vibrationTestMethod: string; vibrationAllowLimit: string; vibrationTestResult: string;
}
export interface VibrationRef { getFormData: () => VibrationFormData; }

const DEFAULT_DATA: VibrationFormData = {
    vibrationId: 0,
    amplitudeH: 0, amplitudeV: 0, amplitudeS: 0,
    speedH: 0, speedV: 0, speedS: 0,
    nonAmplitudeH: 0, nonAmplitudeV: 0, nonAmplitudeS: 0,
    nonSpeedH: 0, nonSpeedV: 0, nonSpeedS: 0,
    vibrationTestMethod: "", vibrationAllowLimit: "", vibrationTestResult: "",
};

const Vibration = forwardRef<VibrationRef>((_, ref) => {
    const { selectedRow } = useInspectionPage();
    const [formData, setFormData] = useState<VibrationFormData>({ ...DEFAULT_DATA });

    const { data } = useSWR<MachineType>(
        selectedRow ? `/api/delivery/delivery-inspection/machine/${selectedRow.id}` : null, fetcher.get,
    );

    useEffect(() => {
        if (data) {
            setFormData({
                vibrationId: data.vibrationId ?? 0,
                amplitudeH: data.amplitudeH ?? 0, amplitudeV: data.amplitudeV ?? 0, amplitudeS: data.amplitudeS ?? 0,
                speedH: data.speedH ?? 0, speedV: data.speedV ?? 0, speedS: data.speedS ?? 0,
                nonAmplitudeH: data.nonAmplitudeH ?? 0, nonAmplitudeV: data.nonAmplitudeV ?? 0, nonAmplitudeS: data.nonAmplitudeS ?? 0,
                nonSpeedH: data.nonSpeedH ?? 0, nonSpeedV: data.nonSpeedV ?? 0, nonSpeedS: data.nonSpeedS ?? 0,
                vibrationTestMethod: data.vibrationTestMethod ?? "", vibrationAllowLimit: data.vibrationAllowLimit ?? "", vibrationTestResult: data.vibrationTestResult ?? "",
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

    const thClass = "border border-gray-300 px-2 py-1 bg-blue-100 text-center text-xs whitespace-pre-line font-normal";
    const tdClass = "border border-gray-300 px-2 py-1 text-center text-xs";
    const inputClass = "w-full px-2 py-1 border border-gray-300 rounded";

    return (
        <table className="w-full border-collapse text-xs">
            <thead>
            <tr>
                <th colSpan={10} className={thClass}>진동</th>
            </tr>
            <tr>
                <th rowSpan={2} className={thClass}>구분</th>
                <th colSpan={3} className={thClass}>Drive End</th>
                <th colSpan={3} className={thClass}>Non Drive End</th>
                <th rowSpan={2} className={thClass}>시험방법</th>
                <th rowSpan={2} className={thClass}>허용한도</th>
                <th rowSpan={2} className={thClass}>시험결과</th>
            </tr>
            <tr>
                <th className={thClass}>H</th><th className={thClass}>V</th><th className={thClass}>A</th>
                <th className={thClass}>H</th><th className={thClass}>V</th><th className={thClass}>A</th>
            </tr>
            </thead>
            <tbody>
            <tr>
                <td className={tdClass}>진폭</td>
                <td className={tdClass}><input type="number" value={formData.amplitudeH} onChange={(e) => setFormData(prev => ({ ...prev, amplitudeH: Number(e.target.value) }))} className={inputClass} /></td>
                <td className={tdClass}><input type="number" value={formData.amplitudeV} onChange={(e) => setFormData(prev => ({ ...prev, amplitudeV: Number(e.target.value) }))} className={inputClass} /></td>
                <td className={tdClass}><input type="number" value={formData.amplitudeS} onChange={(e) => setFormData(prev => ({ ...prev, amplitudeS: Number(e.target.value) }))} className={inputClass} /></td>
                <td className={tdClass}><input type="number" value={formData.nonAmplitudeH} onChange={(e) => setFormData(prev => ({ ...prev, nonAmplitudeH: Number(e.target.value) }))} className={inputClass} /></td>
                <td className={tdClass}><input type="number" value={formData.nonAmplitudeV} onChange={(e) => setFormData(prev => ({ ...prev, nonAmplitudeV: Number(e.target.value) }))} className={inputClass} /></td>
                <td className={tdClass}><input type="number" value={formData.nonAmplitudeS} onChange={(e) => setFormData(prev => ({ ...prev, nonAmplitudeS: Number(e.target.value) }))} className={inputClass} /></td>
                <td className={tdClass} rowSpan={2}><MySelect value={formData.vibrationTestMethod} onChange={(v) => handleChange("vibrationTestMethod", v)} options={testMethodSelectOptions} placeholder="선택" /></td>
                <td className={tdClass} rowSpan={2}><MySelect value={formData.vibrationAllowLimit} onChange={(v) => handleChange("vibrationAllowLimit", v)} options={allowableLimitSelectOptions} placeholder="선택" /></td>
                <td className={tdClass} rowSpan={2}><MySelect value={formData.vibrationTestResult} onChange={(v) => handleChange("vibrationTestResult", v)} options={TEST_RESULT_OPTIONS} placeholder="선택" /></td>
            </tr>
            <tr>
                <td className={tdClass}>속도</td>
                <td className={tdClass}><input type="number" value={formData.speedH} onChange={(e) => setFormData(prev => ({ ...prev, speedH: Number(e.target.value) }))} className={inputClass} /></td>
                <td className={tdClass}><input type="number" value={formData.speedV} onChange={(e) => setFormData(prev => ({ ...prev, speedV: Number(e.target.value) }))} className={inputClass} /></td>
                <td className={tdClass}><input type="number" value={formData.speedS} onChange={(e) => setFormData(prev => ({ ...prev, speedS: Number(e.target.value) }))} className={inputClass} /></td>
                <td className={tdClass}><input type="number" value={formData.nonSpeedH} onChange={(e) => setFormData(prev => ({ ...prev, nonSpeedH: Number(e.target.value) }))} className={inputClass} /></td>
                <td className={tdClass}><input type="number" value={formData.nonSpeedV} onChange={(e) => setFormData(prev => ({ ...prev, nonSpeedV: Number(e.target.value) }))} className={inputClass} /></td>
                <td className={tdClass}><input type="number" value={formData.nonSpeedS} onChange={(e) => setFormData(prev => ({ ...prev, nonSpeedS: Number(e.target.value) }))} className={inputClass} /></td>
            </tr>
            </tbody>
        </table>
    );
});

Vibration.displayName = "Vibration";
export default Vibration;