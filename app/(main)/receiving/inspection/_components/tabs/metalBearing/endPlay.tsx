"use client";

import Image from "next/image";
import SimpleTable from "@/components/ui/simpleTable";
import { usePage } from "../../../context";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import { useEffect, useState, useCallback, useMemo } from "react";
import { useAlert } from "@/hooks/useAlert";
import { useMetalBearingSave } from "./metalBearingWrapper";
import { MetalEndPlayType } from "../../../types";
import pullImage from "./images/pull.png";
import pushImage from "./images/push.png";
import airGapImage from "./images/AIRGAP.png";

const DEFAULT_FORM_DATA: MetalEndPlayType = {
    storeId: 0,
    pull: 0,
    push: 0,
    unit: "mm",
};

export default function EndPlay() {
    const { selectedRow } = usePage();
    const { showError } = useAlert();
    const { registerSave, registerMutate } = useMetalBearingSave();

    const { data, mutate } = useSWR<MetalEndPlayType>(
        selectedRow
            ? `/api/receiving/inspection/metalBearing/endPlay?id=${selectedRow.id}`
            : null,
        fetcher.get,
    );

    useEffect(() => {
        if (selectedRow?.id) {
            mutate();
        }
    }, [selectedRow?.id, mutate]);

    const initialFormData = useMemo(() => {
        if (data) {
            return data;
        }
        return DEFAULT_FORM_DATA;
    }, [data]);

    const [formData, setFormData] = useState<MetalEndPlayType>(DEFAULT_FORM_DATA);

    useEffect(() => {
        setFormData(initialFormData);
    }, [initialFormData]);

    const handleChange = useCallback((field: keyof MetalEndPlayType, value: any) => {
        const actualValue = typeof value === 'object' && value?.target?.value
            ? value.target.value
            : value;

        setFormData(prev => ({
            ...prev,
            [field]: ['pull', 'push'].includes(field)
                ? (Number(actualValue) || 0)
                : actualValue
        }));
    }, []);

    const handleSave = useCallback(async () => {
        if (!selectedRow?.id) {
            showError("입고 정보를 먼저 선택해주세요.");
            throw new Error("No selected row");
        }

        const payload: any = {
            pull: formData.pull,
            push: formData.push,
            storeId: selectedRow.id,
        };

        // id가 있을 때만 포함 (수정 시)
        if (formData.id) {
            payload.id = formData.id;
        }

        await fetcher.post("/api/receiving/inspection/metalBearing/endPlay", payload);
        await mutate();
    }, [selectedRow, formData, mutate, showError]);

    useEffect(() => {
        registerSave("endPlay", handleSave);
        registerMutate("endPlay", async () => {
            await mutate();
        });
    }, [registerSave, registerMutate, handleSave, mutate]);

    const displayData = useMemo(() => {
        return [
            {
                type: 'image',
                pullImage: pullImage,
                pushImage: pushImage,
            },
            {
                type: 'input',
                pull: formData.pull,
                push: formData.push,
            },
            {
                type: 'total',
                total: (formData.pull || 0) + (formData.push || 0),
            }
        ];
    }, [formData]);

    const columnsEndPlay = [
        {
            header: "End-Play",
            columns: [
                {
                    accessorKey: "pull",
                    header: "\u200B",
                    cell: (row: any) => {
                        if (row.type === 'image') {
                            return (
                                <div className="flex justify-center bg-white p-2">
                                    <Image
                                        src={row.pullImage}
                                        alt="Pull"
                                        width={340}
                                        height={150}
                                        className="object-contain"
                                    />
                                </div>
                            );
                        }
                        if (row.type === 'input') {
                            return (
                                <div className="flex items-center gap-10 py-2.5">
                                    <span className="whitespace-nowrap text-lg font-medium ml-3">Pull</span>
                                    <input
                                        type="number"
                                        step="0.06"
                                        value={row.pull ?? 0}
                                        onChange={(e) => handleChange("pull", e.target.value)}
                                        className="flex-1 px-3 py-3 text-lg border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            );
                        }
                        if (row.type === 'total') {
                            return (
                                <div className="text-center font-bold text-lg">
                                    합계 (Total)
                                </div>
                            );
                        }
                    },
                },
                {
                    accessorKey: "push",
                    header: "\u200B",
                    cell: (row: any) => {
                        if (row.type === 'image') {
                            return (
                                <div className="flex justify-center bg-white p-2">
                                    <Image
                                        src={row.pushImage}
                                        alt="Push"
                                        width={340}
                                        height={150}
                                        className="object-contain"
                                    />
                                </div>
                            );
                        }
                        if (row.type === 'input') {
                            return (
                                <div className="flex items-center gap-10">
                                    <span className="whitespace-nowrap text-lg font-medium ml-3">Push</span>
                                    <input
                                        type="number"
                                        step="0.01"
                                        value={row.push ?? 0}
                                        onChange={(e) => handleChange("push", e.target.value)}
                                        className="flex-1 px-2 py-3 text-lg border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            );
                        }
                        if (row.type === 'total') {
                            return (
                                <div className="text-center font-bold text-lg">
                                    {row.total.toFixed(2)}
                                </div>
                            );
                        }
                    },
                },
            ],
        },
    ];

    const columnsAirGap = [
        {
            accessorKey: "airGap",
            header: "AIR-GAP",
            cell: () => (
                <div className="flex justify-center bg-white p-4">
                    <Image
                        src={airGapImage}
                        alt="Air Gap"
                        width={600}
                        height={300}
                        className="object-contain"
                    />
                </div>
            ),
        },
    ];

    return (
        <div>
            <div className="font-bold text-lg mb-4">End Play (축 유동)</div>
            <style jsx global>{`
                .endplay-table thead tr:nth-child(2) th {
                    height: 0 !important;
                    padding: 0 !important;
                    line-height: 0 !important;
                    font-size: 0 !important;
                    border-top: none !important;
                }
            `}</style>
            <div className="flex gap-4">
                <div className="flex-1 endplay-table">
                    <SimpleTable columns={columnsEndPlay} data={displayData} />
                </div>
                <div className="flex-1">
                    <SimpleTable columns={columnsAirGap} data={[{}]} />
                </div>
            </div>
        </div>
    );
}