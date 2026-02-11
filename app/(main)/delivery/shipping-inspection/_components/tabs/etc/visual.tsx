"use client";

import SimpleTable from "@/components/ui/simpleTable";
import useSWR from "swr";
import { useInspectionPage } from "../../../inspectionPageContext";
import { fetcher } from "@/libs/fetcher";
import { EtcType } from "../../../types";
import MySelect from "@/components/ui/input/mySelect";
import { useState, useEffect, useCallback, forwardRef, useImperativeHandle } from "react";

const TEST_RESULT_OPTIONS = [
    { label: "GOOD (양호)", value: "GOOD (양호)" }, { label: "Corrosion (부식)", value: "Corrosion (부식)" }, { label: "Fail (불량)", value: "Fail (불량)" },
];

const extractValue = (value: any): string => {
    if (typeof value === "object" && value?.target?.value) return value.target.value;
    return value;
};

export interface VisualFormData {
    etcId: number;
    nameplate: string; painting: string; surface: string;
}
export interface VisualRef { getFormData: () => VisualFormData; }

const DEFAULT_DATA: VisualFormData = {
    etcId: 0, nameplate: "", painting: "", surface: "",
};

const Visual = forwardRef<VisualRef>((_, ref) => {
    const { selectedRow } = useInspectionPage();
    const [formData, setFormData] = useState<VisualFormData>({ ...DEFAULT_DATA });

    const { data } = useSWR<EtcType>(
        selectedRow ? `/api/delivery/delivery-inspection/etc/${selectedRow.id}` : null, fetcher.get,
    );

    useEffect(() => {
        if (data) {
            setFormData({
                etcId: data.etcId ?? 0,
                nameplate: data.nameplate ?? "", painting: data.painting ?? "", surface: data.surface ?? "",
            });
        } else {
            setFormData({ ...DEFAULT_DATA });
        }
    }, [data]);

    useImperativeHandle(ref, () => ({ getFormData: () => formData }), [formData]);

    const handleChange = useCallback((field: string, value: any) => {
        setFormData(prev => ({ ...prev, [field]: extractValue(value) }));
    }, []);

    const transformedData = [formData];
    const columns = [
        {
            header: "육안검사",
            columns: [
                { accessorKey: "nameplate", header: "명판사양 일치유무\nNameplate", cell: () => <MySelect value={formData.nameplate} onChange={(v) => handleChange("nameplate", v)} options={TEST_RESULT_OPTIONS} placeholder="선택" /> },
                { accessorKey: "painting", header: "외관 상태\nPainting", cell: () => <MySelect value={formData.painting} onChange={(v) => handleChange("painting", v)} options={TEST_RESULT_OPTIONS} placeholder="선택" /> },
                { accessorKey: "surface", header: "축 및 바닥면 이상유무\nSurface", cell: () => <MySelect value={formData.surface} onChange={(v) => handleChange("surface", v)} options={TEST_RESULT_OPTIONS} placeholder="선택" /> },
            ],
        },
    ];

    return <SimpleTable columns={columns} data={transformedData} />;
});

Visual.displayName = "Visual";
export default Visual;