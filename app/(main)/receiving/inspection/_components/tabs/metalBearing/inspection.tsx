"use client";

import Image from "next/image";
import { usePage } from "../../../context";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import { useEffect, useState, useCallback, useMemo } from "react";
import { useAlert } from "@/hooks/useAlert";
import { useMetalBearingSave } from "./metalBearingWrapper";
import { MetalInspectionType } from "../../../types";
import BearingIDImage from "./images/BearingI,D.png";
import JournalImage from "./images/Journal.png";
import LabyrinthImage from "./images/Labyrinth.png"
import HousingImage from "./images/Housing.png"
import ODImage from "./images/O.D.png"
import RingImage from "./images/Ring.png"
import 'katex/dist/katex.min.css';
import { InlineMath } from 'react-katex';

export default function Inspection() {
    const { selectedRow } = usePage();
    const { showError } = useAlert();
    const { registerSave, registerMutate } = useMetalBearingSave();

    const { data, mutate } = useSWR<MetalInspectionType[]>(
        selectedRow
            ? `/api/receiving/inspection/metalBearing/inspection?id=${selectedRow.id}`
            : null,
        fetcher.get,
    );

    useEffect(() => {
        if (selectedRow?.id) {
            mutate();
        }
    }, [selectedRow?.id, mutate]);

    const initialFormData = useMemo(() => {
        return [
            // Metal Bearing I.D - DE (order 1)
            { storeId: 0, resultIn: data?.find(d => d.order === 1 && d.division === 'DE' && d.item === 'A-A')?.resultIn || 0, resultOut: data?.find(d => d.order === 1 && d.division === 'DE' && d.item === 'A-A')?.resultOut || 0, division: "DE", item: "A-A", order: 1, unit: "mm", id: data?.find(d => d.order === 1 && d.division === 'DE' && d.item === 'A-A')?.id },
            { storeId: 0, resultIn: data?.find(d => d.order === 1 && d.division === 'DE' && d.item === 'B-B')?.resultIn || 0, resultOut: data?.find(d => d.order === 1 && d.division === 'DE' && d.item === 'B-B')?.resultOut || 0, division: "DE", item: "B-B", order: 1, unit: "mm", id: data?.find(d => d.order === 1 && d.division === 'DE' && d.item === 'B-B')?.id },
            { storeId: 0, resultIn: data?.find(d => d.order === 1 && d.division === 'DE' && d.item === 'C-C')?.resultIn || 0, resultOut: data?.find(d => d.order === 1 && d.division === 'DE' && d.item === 'C-C')?.resultOut || 0, division: "DE", item: "C-C", order: 1, unit: "mm", id: data?.find(d => d.order === 1 && d.division === 'DE' && d.item === 'C-C')?.id },
            // Metal Bearing I.D - NDE (order 1)
            { storeId: 0, resultIn: data?.find(d => d.order === 1 && d.division === 'NDE' && d.item === 'A-A')?.resultIn || 0, resultOut: data?.find(d => d.order === 1 && d.division === 'NDE' && d.item === 'A-A')?.resultOut || 0, division: "NDE", item: "A-A", order: 1, unit: "mm", id: data?.find(d => d.order === 1 && d.division === 'NDE' && d.item === 'A-A')?.id },
            { storeId: 0, resultIn: data?.find(d => d.order === 1 && d.division === 'NDE' && d.item === 'B-B')?.resultIn || 0, resultOut: data?.find(d => d.order === 1 && d.division === 'NDE' && d.item === 'B-B')?.resultOut || 0, division: "NDE", item: "B-B", order: 1, unit: "mm", id: data?.find(d => d.order === 1 && d.division === 'NDE' && d.item === 'B-B')?.id },
            { storeId: 0, resultIn: data?.find(d => d.order === 1 && d.division === 'NDE' && d.item === 'C-C')?.resultIn || 0, resultOut: data?.find(d => d.order === 1 && d.division === 'NDE' && d.item === 'C-C')?.resultOut || 0, division: "NDE", item: "C-C", order: 1, unit: "mm", id: data?.find(d => d.order === 1 && d.division === 'NDE' && d.item === 'C-C')?.id },

            // Shaft O.D (Journal) - DE (order 2)
            { storeId: 0, resultIn: data?.find(d => d.order === 2 && d.division === 'DE' && d.item === 'A-A')?.resultIn || 0, resultOut: data?.find(d => d.order === 2 && d.division === 'DE' && d.item === 'A-A')?.resultOut || 0, division: "DE", item: "A-A", order: 2, unit: "mm", id: data?.find(d => d.order === 2 && d.division === 'DE' && d.item === 'A-A')?.id },
            { storeId: 0, resultIn: data?.find(d => d.order === 2 && d.division === 'DE' && d.item === 'B-B')?.resultIn || 0, resultOut: data?.find(d => d.order === 2 && d.division === 'DE' && d.item === 'B-B')?.resultOut || 0, division: "DE", item: "B-B", order: 2, unit: "mm", id: data?.find(d => d.order === 2 && d.division === 'DE' && d.item === 'B-B')?.id },
            // Shaft O.D (Journal) - NDE (order 2)
            { storeId: 0, resultIn: data?.find(d => d.order === 2 && d.division === 'NDE' && d.item === 'A-A')?.resultIn || 0, resultOut: data?.find(d => d.order === 2 && d.division === 'NDE' && d.item === 'A-A')?.resultOut || 0, division: "NDE", item: "A-A", order: 2, unit: "mm", id: data?.find(d => d.order === 2 && d.division === 'NDE' && d.item === 'A-A')?.id },
            { storeId: 0, resultIn: data?.find(d => d.order === 2 && d.division === 'NDE' && d.item === 'B-B')?.resultIn || 0, resultOut: data?.find(d => d.order === 2 && d.division === 'NDE' && d.item === 'B-B')?.resultOut || 0, division: "NDE", item: "B-B", order: 2, unit: "mm", id: data?.find(d => d.order === 2 && d.division === 'NDE' && d.item === 'B-B')?.id },

            // Oil Labyrinth - DE (order 3)
            { storeId: 0, resultIn: data?.find(d => d.order === 3 && d.division === 'DE' && d.item === 'A-A')?.resultIn || 0, resultOut: data?.find(d => d.order === 3 && d.division === 'DE' && d.item === 'A-A')?.resultOut || 0, division: "DE", item: "A-A", order: 3, unit: "mm", id: data?.find(d => d.order === 3 && d.division === 'DE' && d.item === 'A-A')?.id },
            { storeId: 0, resultIn: data?.find(d => d.order === 3 && d.division === 'DE' && d.item === 'B-B')?.resultIn || 0, resultOut: data?.find(d => d.order === 3 && d.division === 'DE' && d.item === 'B-B')?.resultOut || 0, division: "DE", item: "B-B", order: 3, unit: "mm", id: data?.find(d => d.order === 3 && d.division === 'DE' && d.item === 'B-B')?.id },
            // Oil Labyrinth - NDE (order 3)
            { storeId: 0, resultIn: data?.find(d => d.order === 3 && d.division === 'NDE' && d.item === 'A-A')?.resultIn || 0, resultOut: data?.find(d => d.order === 3 && d.division === 'NDE' && d.item === 'A-A')?.resultOut || 0, division: "NDE", item: "A-A", order: 3, unit: "mm", id: data?.find(d => d.order === 3 && d.division === 'NDE' && d.item === 'A-A')?.id },
            { storeId: 0, resultIn: data?.find(d => d.order === 3 && d.division === 'NDE' && d.item === 'B-B')?.resultIn || 0, resultOut: data?.find(d => d.order === 3 && d.division === 'NDE' && d.item === 'B-B')?.resultOut || 0, division: "NDE", item: "B-B", order: 3, unit: "mm", id: data?.find(d => d.order === 3 && d.division === 'NDE' && d.item === 'B-B')?.id },

            // Housing I.D - DE (order 4)
            { storeId: 0, resultIn: data?.find(d => d.order === 4 && d.division === 'DE' && d.item === 'Brg O.D')?.resultIn || 0, resultOut: data?.find(d => d.order === 4 && d.division === 'DE' && d.item === 'Brg O.D')?.resultOut || 0, division: "DE", item: "Brg O.D", order: 4, unit: "mm", id: data?.find(d => d.order === 4 && d.division === 'DE' && d.item === 'Brg O.D')?.id },
            { storeId: 0, resultIn: data?.find(d => d.order === 4 && d.division === 'DE' && d.item === 'Housing I.D')?.resultIn || 0, resultOut: data?.find(d => d.order === 4 && d.division === 'DE' && d.item === 'Housing I.D')?.resultOut || 0, division: "DE", item: "Housing I.D", order: 4, unit: "mm", id: data?.find(d => d.order === 4 && d.division === 'DE' && d.item === 'Housing I.D')?.id },
            { storeId: 0, resultIn: data?.find(d => d.order === 4 && d.division === 'DE' && d.item === '공차')?.resultIn || 0, resultOut: data?.find(d => d.order === 4 && d.division === 'DE' && d.item === '공차')?.resultOut || 0, division: "DE", item: "공차", order: 4, unit: "mm", id: data?.find(d => d.order === 4 && d.division === 'DE' && d.item === '공차')?.id },
            // Housing I.D - NDE (order 4)
            { storeId: 0, resultIn: data?.find(d => d.order === 4 && d.division === 'NDE' && d.item === 'Brg O.D')?.resultIn || 0, resultOut: data?.find(d => d.order === 4 && d.division === 'NDE' && d.item === 'Brg O.D')?.resultOut || 0, division: "NDE", item: "Brg O.D", order: 4, unit: "mm", id: data?.find(d => d.order === 4 && d.division === 'NDE' && d.item === 'Brg O.D')?.id },
            { storeId: 0, resultIn: data?.find(d => d.order === 4 && d.division === 'NDE' && d.item === 'Housing I.D')?.resultIn || 0, resultOut: data?.find(d => d.order === 4 && d.division === 'NDE' && d.item === 'Housing I.D')?.resultOut || 0, division: "NDE", item: "Housing I.D", order: 4, unit: "mm", id: data?.find(d => d.order === 4 && d.division === 'NDE' && d.item === 'Housing I.D')?.id },
            { storeId: 0, resultIn: data?.find(d => d.order === 4 && d.division === 'NDE' && d.item === '공차')?.resultIn || 0, resultOut: data?.find(d => d.order === 4 && d.division === 'NDE' && d.item === '공차')?.resultOut || 0, division: "NDE", item: "공차", order: 4, unit: "mm", id: data?.find(d => d.order === 4 && d.division === 'NDE' && d.item === '공차')?.id },

            // Shaft O.D (Oil Labyrinth) - DE (order 5)
            { storeId: 0, resultIn: data?.find(d => d.order === 5 && d.division === 'DE' && d.item === 'A-A')?.resultIn || 0, resultOut: data?.find(d => d.order === 5 && d.division === 'DE' && d.item === 'A-A')?.resultOut || 0, division: "DE", item: "A-A", order: 5, unit: "mm", id: data?.find(d => d.order === 5 && d.division === 'DE' && d.item === 'A-A')?.id },
            { storeId: 0, resultIn: data?.find(d => d.order === 5 && d.division === 'DE' && d.item === 'B-B')?.resultIn || 0, resultOut: data?.find(d => d.order === 5 && d.division === 'DE' && d.item === 'B-B')?.resultOut || 0, division: "DE", item: "B-B", order: 5, unit: "mm", id: data?.find(d => d.order === 5 && d.division === 'DE' && d.item === 'B-B')?.id },
            // Shaft O.D (Oil Labyrinth) - NDE (order 5)
            { storeId: 0, resultIn: data?.find(d => d.order === 5 && d.division === 'NDE' && d.item === 'A-A')?.resultIn || 0, resultOut: data?.find(d => d.order === 5 && d.division === 'NDE' && d.item === 'A-A')?.resultOut || 0, division: "NDE", item: "A-A", order: 5, unit: "mm", id: data?.find(d => d.order === 5 && d.division === 'NDE' && d.item === 'A-A')?.id },
            { storeId: 0, resultIn: data?.find(d => d.order === 5 && d.division === 'NDE' && d.item === 'B-B')?.resultIn || 0, resultOut: data?.find(d => d.order === 5 && d.division === 'NDE' && d.item === 'B-B')?.resultOut || 0, division: "NDE", item: "B-B", order: 5, unit: "mm", id: data?.find(d => d.order === 5 && d.division === 'NDE' && d.item === 'B-B')?.id },

            // Oil-Ring - DE (order 6)
            { storeId: 0, resultIn: data?.find(d => d.order === 6 && d.division === 'DE' && d.item === 'A-A')?.resultIn || 0, resultOut: data?.find(d => d.order === 6 && d.division === 'DE' && d.item === 'A-A')?.resultOut || 0, division: "DE", item: "A-A", order: 6, unit: "mm", id: data?.find(d => d.order === 6 && d.division === 'DE' && d.item === 'A-A')?.id },
            { storeId: 0, resultIn: data?.find(d => d.order === 6 && d.division === 'DE' && d.item === 'B-B')?.resultIn || 0, resultOut: data?.find(d => d.order === 6 && d.division === 'DE' && d.item === 'B-B')?.resultOut || 0, division: "DE", item: "B-B", order: 6, unit: "mm", id: data?.find(d => d.order === 6 && d.division === 'DE' && d.item === 'B-B')?.id },
            // Oil-Ring - NDE (order 6)
            { storeId: 0, resultIn: data?.find(d => d.order === 6 && d.division === 'NDE' && d.item === 'A-A')?.resultIn || 0, resultOut: data?.find(d => d.order === 6 && d.division === 'NDE' && d.item === 'A-A')?.resultOut || 0, division: "NDE", item: "A-A", order: 6, unit: "mm", id: data?.find(d => d.order === 6 && d.division === 'NDE' && d.item === 'A-A')?.id },
            { storeId: 0, resultIn: data?.find(d => d.order === 6 && d.division === 'NDE' && d.item === 'B-B')?.resultIn || 0, resultOut: data?.find(d => d.order === 6 && d.division === 'NDE' && d.item === 'B-B')?.resultOut || 0, division: "NDE", item: "B-B", order: 6, unit: "mm", id: data?.find(d => d.order === 6 && d.division === 'NDE' && d.item === 'B-B')?.id },
        ];
    }, [data]);

    const [formData, setFormData] = useState<MetalInspectionType[]>([]);

    useEffect(() => {
        setFormData(initialFormData);
    }, [initialFormData]);

    const handleChange = useCallback((order: number, division: string, item: string, field: keyof MetalInspectionType, value: any) => {
        const actualValue = typeof value === 'object' && value?.target?.value
            ? value.target.value
            : value;

        setFormData(prev => prev.map(formItem =>
            formItem.order === order && formItem.division === division && formItem.item === item ? {
                ...formItem,
                [field]: ['resultIn', 'resultOut'].includes(field)
                    ? (Number(actualValue) || 0)
                    : actualValue
            } : formItem
        ));
    }, []);

    const handleSave = useCallback(async () => {
        if (!selectedRow?.id) {
            showError("입고 정보를 먼저 선택해주세요.");
            throw new Error("No selected row");
        }

        for (const item of formData) {
            const payload: any = {
                storeId: selectedRow.id,
                resultIn: item.resultIn,
                resultOut: item.resultOut,
                division: item.division,
                item: item.item,
                order: item.order,
                unit: item.unit,
            };

            // id가 있을 때만 포함 (수정 시)
            if (item.id) {
                payload.id = item.id;
            }

            await fetcher.post("/api/receiving/inspection/metalBearing/inspection", payload);
        }

        await mutate();
    }, [selectedRow, formData, mutate, showError]);

    useEffect(() => {
        registerSave("inspection", handleSave);
        registerMutate("inspection", async () => {
            await mutate();
        });
    }, [registerSave, registerMutate, handleSave, mutate]);

    const getDataByOrderAndDivisionAndItem = (order: number, division: string, item: string) => {
        return formData.find(d => d.order === order && d.division === division && d.item === item) || {
            storeId: 0,
            resultIn: 0,
            resultOut: 0,
            division: division,
            item: item,
            order: order,
            unit: "mm",
        };
    };

    return (
        <div className="space-y-6">
            <div className="flex gap-4">
                {/* 왼쪽 컬럼 */}
                <div className="flex-1">
                    {/* Metal Bearing I.D */}
                    <table className="w-full border-collapse border border-gray-300">
                        <colgroup>
                            <col style={{ width: '35%' }} />
                            <col style={{ width: '14%' }} />
                            <col style={{ width: '14%' }} />
                            <col style={{ width: '13%' }} />
                            <col style={{ width: '13%' }} />
                            <col style={{ width: '13%' }} />
                            <col style={{ width: '13%' }} />
                        </colgroup>
                        <thead>
                        <tr>
                            <th className="border border-gray-300 bg-blue-100 px-4 py-2" colSpan={6}>
                                Metal Bearing I.D
                            </th>
                        </tr>
                        <tr>
                            <th className="border border-gray-300 bg-white p-1" rowSpan={3}>
                                <div className="flex justify-center items-center h-full">
                                    <Image src={BearingIDImage} alt="MetalBearing" width={120} className="object-contain max-h-full" />
                                </div>
                            </th>
                            <th className="border border-gray-300 bg-blue-100 px-4 py-2" rowSpan={2}></th>
                            <th className="border border-gray-300 bg-blue-100 px-4 py-2" colSpan={2}>DE</th>
                            <th className="border border-gray-300 bg-blue-100 px-4 py-2" colSpan={2}>NDE</th>
                        </tr>
                        <tr>
                            <th className="border border-gray-300 bg-blue-100 px-2 py-2 text-lg">IN</th>
                            <th className="border border-gray-300 bg-blue-100 px-2 py-2 text-lg">OUT</th>
                            <th className="border border-gray-300 bg-blue-100 px-2 py-2 text-lg">IN</th>
                            <th className="border border-gray-300 bg-blue-100 px-2 py-2 text-lg">OUT</th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr>
                            <td className="border border-gray-300 px-4 py-2 text-center font-medium" rowSpan={3}>육안검사</td>
                            <td className="border border-gray-300 px-4 py-2 text-center font-medium">A-A</td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(1, 'DE', 'A-A').resultIn ?? 0} onChange={(e) => handleChange(1, 'DE', 'A-A', "resultIn", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(1, 'DE', 'A-A').resultOut ?? 0} onChange={(e) => handleChange(1, 'DE', 'A-A', "resultOut", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(1, 'NDE', 'A-A').resultIn ?? 0} onChange={(e) => handleChange(1, 'NDE', 'A-A', "resultIn", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(1, 'NDE', 'A-A').resultOut ?? 0} onChange={(e) => handleChange(1, 'NDE', 'A-A', "resultOut", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                        </tr>
                        <tr>
                            <td className="border border-gray-300 px-4 py-2 text-center font-medium">B-B</td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(1, 'DE', 'B-B').resultIn ?? 0} onChange={(e) => handleChange(1, 'DE', 'B-B', "resultIn", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(1, 'DE', 'B-B').resultOut ?? 0} onChange={(e) => handleChange(1, 'DE', 'B-B', "resultOut", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(1, 'NDE', 'B-B').resultIn ?? 0} onChange={(e) => handleChange(1, 'NDE', 'B-B', "resultIn", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(1, 'NDE', 'B-B').resultOut ?? 0} onChange={(e) => handleChange(1, 'NDE', 'B-B', "resultOut", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                        </tr>
                        <tr>
                            <td className="border border-gray-300 px-4 py-2 text-center font-medium">C-C</td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(1, 'DE', 'C-C').resultIn ?? 0} onChange={(e) => handleChange(1, 'DE', 'C-C', "resultIn", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(1, 'DE', 'C-C').resultOut ?? 0} onChange={(e) => handleChange(1, 'DE', 'C-C', "resultOut", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(1, 'NDE', 'C-C').resultIn ?? 0} onChange={(e) => handleChange(1, 'NDE', 'C-C', "resultIn", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(1, 'NDE', 'C-C').resultOut ?? 0} onChange={(e) => handleChange(1, 'NDE', 'C-C', "resultOut", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                        </tr>
                        </tbody>
                    </table>

                    {/* Oil Labyrinth */}
                    <table className="w-full border-collapse border border-gray-300 mt-4">
                        <colgroup>
                            <col style={{ width: '35%' }} />
                            <col style={{ width: '14%' }} />
                            <col style={{ width: '14%' }} />
                            <col style={{ width: '13%' }} />
                            <col style={{ width: '13%' }} />
                            <col style={{ width: '13%' }} />
                            <col style={{ width: '13%' }} />
                        </colgroup>
                        <thead>
                        <tr>
                            <th className="border border-gray-300 bg-blue-100 px-4 py-2" colSpan={6}>
                                Oil Labyrinth
                            </th>
                        </tr>
                        <tr>
                            <th className="border border-gray-300 bg-white p-1" rowSpan={3}>
                                <div className="flex justify-center items-center h-full">
                                    <Image src={LabyrinthImage} alt="Labyrinth" width={160} className="object-contain max-h-full" />
                                </div>
                            </th>
                            <th className="border border-gray-300 bg-blue-100 px-4 py-2" rowSpan={2}></th>
                            <th className="border border-gray-300 bg-blue-100 px-4 py-2" colSpan={2}>DE</th>
                            <th className="border border-gray-300 bg-blue-100 px-4 py-2" colSpan={2}>NDE</th>
                        </tr>
                        <tr>
                            <th className="border border-gray-300 bg-blue-100 px-2 py-2 text-lg">IN</th>
                            <th className="border border-gray-300 bg-blue-100 px-2 py-2 text-lg">OUT</th>
                            <th className="border border-gray-300 bg-blue-100 px-2 py-2 text-lg">IN</th>
                            <th className="border border-gray-300 bg-blue-100 px-2 py-2 text-lg">OUT</th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr>
                            <td className="border border-gray-300 px-4 py-2 text-center font-medium" rowSpan={3}>
                                Fe: 0.4~0.5<br />Br,Al: 0.2~0.3
                            </td>
                            <td className="border border-gray-300 px-4 py-2 text-center font-medium">A-A</td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(3, 'DE', 'A-A').resultIn ?? 0} onChange={(e) => handleChange(3, 'DE', 'A-A', "resultIn", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(3, 'DE', 'A-A').resultOut ?? 0} onChange={(e) => handleChange(3, 'DE', 'A-A', "resultOut", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(3, 'NDE', 'A-A').resultIn ?? 0} onChange={(e) => handleChange(3, 'NDE', 'A-A', "resultIn", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(3, 'NDE', 'A-A').resultOut ?? 0} onChange={(e) => handleChange(3, 'NDE', 'A-A', "resultOut", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                        </tr>
                        <tr>
                            <td className="border border-gray-300 px-4 py-2 text-center font-medium">B-B</td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(3, 'DE', 'B-B').resultIn ?? 0} onChange={(e) => handleChange(3, 'DE', 'B-B', "resultIn", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(3, 'DE', 'B-B').resultOut ?? 0} onChange={(e) => handleChange(3, 'DE', 'B-B', "resultOut", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(3, 'NDE', 'B-B').resultIn ?? 0} onChange={(e) => handleChange(3, 'NDE', 'B-B', "resultIn", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(3, 'NDE', 'B-B').resultOut ?? 0} onChange={(e) => handleChange(3, 'NDE', 'B-B', "resultOut", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                        </tr>
                        </tbody>
                    </table>

                    {/* Housing I.D */}
                    <table className="w-full border-collapse border border-gray-300 mt-4">
                        <colgroup>
                            <col style={{ width: '35%' }} />
                            <col style={{ width: '15%' }} />
                            <col style={{ width: '13%' }} />
                            <col style={{ width: '13%' }} />
                            <col style={{ width: '13%' }} />
                            <col style={{ width: '13%' }} />
                        </colgroup>
                        <thead>
                        <tr>
                            <th className="border border-gray-300 bg-blue-100 px-4 py-2" colSpan={6}>
                                Housing I.D
                            </th>
                        </tr>
                        <tr>
                            <th className="border border-gray-300 bg-white p-1" rowSpan={3}>
                                <div className="flex justify-center items-center h-full">
                                    <Image src={HousingImage} alt="Housing" width={140} className="object-contain max-h-full" />
                                </div>
                            </th>
                            <th className="border border-gray-300 bg-blue-100 px-4 py-2" rowSpan={2}></th>
                            <th className="border border-gray-300 bg-blue-100 px-4 py-2" colSpan={2}>DE</th>
                            <th className="border border-gray-300 bg-blue-100 px-4 py-2" colSpan={2}>NDE</th>
                        </tr>
                        <tr>
                            <th className="border border-gray-300 bg-blue-100 px-2 py-2 text-lg">IN</th>
                            <th className="border border-gray-300 bg-blue-100 px-2 py-2 text-lg">OUT</th>
                            <th className="border border-gray-300 bg-blue-100 px-2 py-2 text-lg">IN</th>
                            <th className="border border-gray-300 bg-blue-100 px-2 py-2 text-lg">OUT</th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr>
                            <td className="border border-gray-300 px-4 py-2 text-center font-medium" rowSpan={3}>
                                5/100 이하
                            </td>
                            <td className="border border-gray-300 px-4 py-2 text-center font-medium">Brg O.D</td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(4, 'DE', 'Brg O.D').resultIn ?? 0} onChange={(e) => handleChange(4, 'DE', 'Brg O.D', "resultIn", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(4, 'DE', 'Brg O.D').resultOut ?? 0} onChange={(e) => handleChange(4, 'DE', 'Brg O.D', "resultOut", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(4, 'NDE', 'Brg O.D').resultIn ?? 0} onChange={(e) => handleChange(4, 'NDE', 'Brg O.D', "resultIn", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(4, 'NDE', 'Brg O.D').resultOut ?? 0} onChange={(e) => handleChange(4, 'NDE', 'Brg O.D', "resultOut", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                        </tr>
                        <tr>
                            <td className="border border-gray-300 px-4 py-2 text-center font-medium">Housing I.D</td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(4, 'DE', 'Housing I.D').resultIn ?? 0} onChange={(e) => handleChange(4, 'DE', 'Housing I.D', "resultIn", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(4, 'DE', 'Housing I.D').resultOut ?? 0} onChange={(e) => handleChange(4, 'DE', 'Housing I.D', "resultOut", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(4, 'NDE', 'Housing I.D').resultIn ?? 0} onChange={(e) => handleChange(4, 'NDE', 'Housing I.D', "resultIn", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(4, 'NDE', 'Housing I.D').resultOut ?? 0} onChange={(e) => handleChange(4, 'NDE', 'Housing I.D', "resultOut", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                        </tr>
                        <tr>
                            <td className="border border-gray-300 px-4 py-2 text-center font-medium">공차</td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(4, 'DE', '공차').resultIn ?? 0} onChange={(e) => handleChange(4, 'DE', '공차', "resultIn", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(4, 'DE', '공차').resultOut ?? 0} onChange={(e) => handleChange(4, 'DE', '공차', "resultOut", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(4, 'NDE', '공차').resultIn ?? 0} onChange={(e) => handleChange(4, 'NDE', '공차', "resultIn", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(4, 'NDE', '공차').resultOut ?? 0} onChange={(e) => handleChange(4, 'NDE', '공차', "resultOut", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                        </tr>
                        </tbody>
                    </table>
                </div>

                {/* 오른쪽 컬럼 */}
                <div className="flex-1">
                    {/* Shaft O.D (Journal) */}
                    <table className="w-full border-collapse border border-gray-300">
                        <colgroup>
                            <col style={{ width: '35%' }} />
                            <col style={{ width: '14%' }} />
                            <col style={{ width: '14%' }} />
                            <col style={{ width: '13%' }} />
                            <col style={{ width: '13%' }} />
                            <col style={{ width: '13%' }} />
                            <col style={{ width: '13%' }} />
                        </colgroup>
                        <thead>
                        <tr>
                            <th className="border border-gray-300 bg-blue-100 px-4 py-2" colSpan={6}>
                                Shaft O.D (Journal)
                            </th>
                        </tr>
                        <tr>
                            <th className="border border-gray-300 bg-white p-1" rowSpan={3}>
                                <div className="flex justify-center items-center h-full">
                                    <Image src={JournalImage} alt="Shaft" width={190} className="object-contain max-h-full" />
                                </div>
                            </th>
                            <th className="border border-gray-300 bg-blue-100 px-4 py-2" rowSpan={2}></th>
                            <th className="border border-gray-300 bg-blue-100 px-4 py-2" colSpan={2}>DE</th>
                            <th className="border border-gray-300 bg-blue-100 px-4 py-2" colSpan={2}>NDE</th>
                        </tr>
                        <tr>
                            <th className="border border-gray-300 bg-blue-100 px-2 py-2 text-lg">IN</th>
                            <th className="border border-gray-300 bg-blue-100 px-2 py-2 text-lg">OUT</th>
                            <th className="border border-gray-300 bg-blue-100 px-2 py-2 text-lg">IN</th>
                            <th className="border border-gray-300 bg-blue-100 px-2 py-2 text-lg">OUT</th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr>
                            <td className="border border-gray-300 px-4 py-2 text-center font-medium" rowSpan={3}>
                                <InlineMath math="\frac{1.85}{1000} \times I.D + 0.1" />
                            </td>
                            <td className="border border-gray-300 px-4 py-2 text-center font-medium">A-A</td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(2, 'DE', 'A-A').resultIn ?? 0} onChange={(e) => handleChange(2, 'DE', 'A-A', "resultIn", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(2, 'DE', 'A-A').resultOut ?? 0} onChange={(e) => handleChange(2, 'DE', 'A-A', "resultOut", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(2, 'NDE', 'A-A').resultIn ?? 0} onChange={(e) => handleChange(2, 'NDE', 'A-A', "resultIn", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(2, 'NDE', 'A-A').resultOut ?? 0} onChange={(e) => handleChange(2, 'NDE', 'A-A', "resultOut", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                        </tr>
                        <tr>
                            <td className="border border-gray-300 px-4 py-2 text-center font-medium">B-B</td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(2, 'DE', 'B-B').resultIn ?? 0} onChange={(e) => handleChange(2, 'DE', 'B-B', "resultIn", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(2, 'DE', 'B-B').resultOut ?? 0} onChange={(e) => handleChange(2, 'DE', 'B-B', "resultOut", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(2, 'NDE', 'B-B').resultIn ?? 0} onChange={(e) => handleChange(2, 'NDE', 'B-B', "resultIn", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(2, 'NDE', 'B-B').resultOut ?? 0} onChange={(e) => handleChange(2, 'NDE', 'B-B', "resultOut", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                        </tr>
                        </tbody>
                    </table>

                    {/* Shaft O.D (Oil Labyrinth) */}
                    <table className="w-full border-collapse border border-gray-300 mt-4">
                        <colgroup>
                            <col style={{ width: '35%' }} />
                            <col style={{ width: '14%' }} />
                            <col style={{ width: '14%' }} />
                            <col style={{ width: '13%' }} />
                            <col style={{ width: '13%' }} />
                            <col style={{ width: '13%' }} />
                            <col style={{ width: '13%' }} />
                        </colgroup>
                        <thead>
                        <tr>
                            <th className="border border-gray-300 bg-blue-100 px-4 py-2" colSpan={6}>
                                Shaft O.D (Oil Labyrinth)
                            </th>
                        </tr>
                        <tr>
                            <th className="border border-gray-300 bg-white p-1" rowSpan={3}>
                                <div className="flex justify-center items-center h-full">
                                    <Image src={ODImage} alt="OD" width={165} className="object-contain max-h-full" />
                                </div>
                            </th>
                            <th className="border border-gray-300 bg-blue-100 px-4 py-2" rowSpan={2}></th>
                            <th className="border border-gray-300 bg-blue-100 px-4 py-2" colSpan={2}>DE</th>
                            <th className="border border-gray-300 bg-blue-100 px-4 py-2" colSpan={2}>NDE</th>
                        </tr>
                        <tr>
                            <th className="border border-gray-300 bg-blue-100 px-2 py-2 text-lg">IN</th>
                            <th className="border border-gray-300 bg-blue-100 px-2 py-2 text-lg">OUT</th>
                            <th className="border border-gray-300 bg-blue-100 px-2 py-2 text-lg">IN</th>
                            <th className="border border-gray-300 bg-blue-100 px-2 py-2 text-lg">OUT</th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr>
                            <td className="border border-gray-300 px-4 py-2 text-center font-medium" rowSpan={3}>
                                육안판정
                            </td>
                            <td className="border border-gray-300 px-4 py-2 text-center font-medium">A-A</td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(5, 'DE', 'A-A').resultIn ?? 0} onChange={(e) => handleChange(5, 'DE', 'A-A', "resultIn", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(5, 'DE', 'A-A').resultOut ?? 0} onChange={(e) => handleChange(5, 'DE', 'A-A', "resultOut", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(5, 'NDE', 'A-A').resultIn ?? 0} onChange={(e) => handleChange(5, 'NDE', 'A-A', "resultIn", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(5, 'NDE', 'A-A').resultOut ?? 0} onChange={(e) => handleChange(5, 'NDE', 'A-A', "resultOut", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                        </tr>
                        <tr>
                            <td className="border border-gray-300 px-4 py-2 text-center font-medium">B-B</td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(5, 'DE', 'B-B').resultIn ?? 0} onChange={(e) => handleChange(5, 'DE', 'B-B', "resultIn", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(5, 'DE', 'B-B').resultOut ?? 0} onChange={(e) => handleChange(5, 'DE', 'B-B', "resultOut", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(5, 'NDE', 'B-B').resultIn ?? 0} onChange={(e) => handleChange(5, 'NDE', 'B-B', "resultIn", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(5, 'NDE', 'B-B').resultOut ?? 0} onChange={(e) => handleChange(5, 'NDE', 'B-B', "resultOut", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                        </tr>
                        </tbody>
                    </table>

                    {/* Oil-Ring */}
                    <table className="w-full border-collapse border border-gray-300 mt-4">
                        <colgroup>
                            <col style={{ width: '35%' }} />
                            <col style={{ width: '14%' }} />
                            <col style={{ width: '14%' }} />
                            <col style={{ width: '13%' }} />
                            <col style={{ width: '13%' }} />
                            <col style={{ width: '13%' }} />
                            <col style={{ width: '13%' }} />
                        </colgroup>
                        <thead>
                        <tr>
                            <th className="border border-gray-300 bg-blue-100 px-4 py-2" colSpan={6}>
                                Oil-Ring
                            </th>
                        </tr>
                        <tr>
                            <th className="border border-gray-300 bg-white p-1" rowSpan={3}>
                                <div className="flex justify-center items-center h-full">
                                    <Image src={RingImage} alt="Ring" width={183} className="object-contain max-h-full" />
                                </div>
                            </th>
                            <th className="border border-gray-300 bg-blue-100 px-4 py-2" rowSpan={2}></th>
                            <th className="border border-gray-300 bg-blue-100 px-4 py-2" colSpan={2}>DE</th>
                            <th className="border border-gray-300 bg-blue-100 px-4 py-2" colSpan={2}>NDE</th>
                        </tr>
                        <tr>
                            <th className="border border-gray-300 bg-blue-100 px-2 py-2 text-lg">IN</th>
                            <th className="border border-gray-300 bg-blue-100 px-2 py-2 text-lg">OUT</th>
                            <th className="border border-gray-300 bg-blue-100 px-2 py-2 text-lg">IN</th>
                            <th className="border border-gray-300 bg-blue-100 px-2 py-2 text-lg">OUT</th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr>
                            <td className="border border-gray-300 px-4 py-2 text-center font-medium" rowSpan={3}>
                                ±1/100 이하
                            </td>
                            <td className="border border-gray-300 px-4 py-2 text-center font-medium">A-A</td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(6, 'DE', 'A-A').resultIn ?? 0} onChange={(e) => handleChange(6, 'DE', 'A-A', "resultIn", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(6, 'DE', 'A-A').resultOut ?? 0} onChange={(e) => handleChange(6, 'DE', 'A-A', "resultOut", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(6, 'NDE', 'A-A').resultIn ?? 0} onChange={(e) => handleChange(6, 'NDE', 'A-A', "resultIn", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(6, 'NDE', 'A-A').resultOut ?? 0} onChange={(e) => handleChange(6, 'NDE', 'A-A', "resultOut", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                        </tr>
                        <tr>
                            <td className="border border-gray-300 px-4 py-2 text-center font-medium">B-B</td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(6, 'DE', 'B-B').resultIn ?? 0} onChange={(e) => handleChange(6, 'DE', 'B-B', "resultIn", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(6, 'DE', 'B-B').resultOut ?? 0} onChange={(e) => handleChange(6, 'DE', 'B-B', "resultOut", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(6, 'NDE', 'B-B').resultIn ?? 0} onChange={(e) => handleChange(6, 'NDE', 'B-B', "resultIn", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                            <td className="border border-gray-300 px-2 py-2">
                                <input type="number" step="0.01" value={getDataByOrderAndDivisionAndItem(6, 'NDE', 'B-B').resultOut ?? 0} onChange={(e) => handleChange(6, 'NDE', 'B-B', "resultOut", e.target.value)} className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </td>
                        </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}