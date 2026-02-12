// app/(main)/receiving/inspection/_components/tabs/measures.tsx

"use client";

import { useState, useCallback, useEffect } from "react";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import { usePage } from "../../context";
import { useAlert } from "@/hooks/useAlert";
import MyButton from "@/components/ui/myButton";
import { MeasuresType } from "../../types";

const DEFAULT_MEASURE: MeasuresType = {
    storeId: 0,
    problem: "",
    measure: "",
};

export default function Measures() {
    const { selectedRow } = usePage();
    const { showSuccess, showError, showConfirm } = useAlert();

    const { data, mutate } = useSWR<MeasuresType[]>(
        selectedRow ? `/api/receiving/inspection/measures?storeId=${selectedRow.id}` : null,
        fetcher.get
    );

    // ⭐️ 기본 3개 행으로 시작
    const [measures, setMeasures] = useState<MeasuresType[]>([
        { ...DEFAULT_MEASURE },
        { ...DEFAULT_MEASURE },
        { ...DEFAULT_MEASURE }
    ]);
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

    // ⭐️ useEffect로 data 변경 감지 및 업데이트
    useEffect(() => {
        if (data && data.length > 0) {
            setMeasures(data);
        } else {
            setMeasures([
                { ...DEFAULT_MEASURE },
                { ...DEFAULT_MEASURE },
                { ...DEFAULT_MEASURE }
            ]);
        }
        setSelectedIndex(null);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [data]);

    useEffect(() => {
        if (selectedRow?.id) {
            mutate();
        }
    }, [selectedRow?.id, mutate]);

    const handleChange = useCallback((index: number, field: keyof MeasuresType, value: string) => {
        setMeasures(prev => prev.map((item, i) =>
            i === index ? { ...item, [field]: value } : item
        ));
    }, []);

    const handleAdd = useCallback(() => {
        setMeasures(prev => [...prev, { ...DEFAULT_MEASURE }]);
    }, []);

    const handleDelete = useCallback(async () => {
        if (selectedIndex === null) {
            showError("삭제할 행을 선택해주세요.");
            return;
        }

        const item = measures[selectedIndex];

        if (item.id) {
            // DB에 저장된 항목 삭제
            try {
                const confirm = await showConfirm("이 항목을 삭제하시겠습니까?");
                if (!confirm.isConfirmed) return;

                await fetcher.delete(`/api/receiving/inspection/measures/${item.id}`);
                showSuccess("삭제되었습니다.");
                await mutate();
                setSelectedIndex(null);
            } catch (error) {
                console.error("삭제 오류:", error);
                showError("삭제에 실패했습니다.");
            }
        } else {
            // 새로 추가한 항목 삭제 (UI에서만 제거)
            setMeasures(prev => prev.filter((_, i) => i !== selectedIndex));
            setSelectedIndex(null);
        }
    }, [selectedIndex, measures, mutate, showSuccess, showError, showConfirm]);

    const handleSave = useCallback(async () => {
        console.log("selectedRow:", selectedRow); // 디버깅용

        if (!selectedRow?.id) {
            showError("입고 정보를 먼저 선택해주세요.");
            return;
        }

        try {
            for (const item of measures) {
                if (!item.problem.trim() && !item.measure.trim()) continue;

                const payload: Partial<MeasuresType> = {
                    storeId: selectedRow.id,
                    problem: item.problem,
                    measure: item.measure,
                };

                if (item.id) {
                    payload.id = item.id;
                }

                await fetcher.post("/api/receiving/inspection/measures", payload);
            }

            showSuccess("저장되었습니다.");
            await mutate();
        } catch (error) {
            console.error("저장 오류:", error);
            showError("저장에 실패했습니다.");
        }
    }, [selectedRow, measures, mutate, showSuccess, showError]);

    const handleRowClick = useCallback((index: number) => {
        setSelectedIndex(prevIndex => prevIndex === index ? null : index);
    }, []);

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">문제점 및 대책</h3>
                <div className="flex gap-2">
                    <MyButton variant="secondary" onClick={handleAdd}>
                        행 추가
                    </MyButton>
                    <MyButton
                        variant="danger"
                        onClick={handleDelete}
                        disabled={selectedIndex === null}
                    >
                        삭제
                    </MyButton>
                    <MyButton onClick={handleSave}>
                        저장
                    </MyButton>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-gray-300">
                    <thead>
                    <tr className="bg-blue-100">
                        <th className="border border-gray-300 px-4 py-2 w-12">No</th>
                        <th className="border border-gray-300 px-4 py-2 w-[45%]">문제점</th>
                        <th className="border border-gray-300 px-4 py-2 w-[45%]">대책</th>
                    </tr>
                    </thead>
                    <tbody>
                    {measures.map((item, index) => (
                        <tr
                            key={item.id || `new-${index}`}
                            className={`cursor-pointer transition-colors ${
                                selectedIndex === index
                                    ? 'bg-blue-100'
                                    : 'hover:bg-gray-50'
                            }`}
                            onClick={() => handleRowClick(index)}
                        >
                            <td className="border border-gray-300 px-4 py-2 text-center">
                                {index + 1}
                            </td>
                            <td className="border border-gray-300 px-2 py-2">
                                <textarea
                                    value={item.problem}
                                    onChange={(e) => handleChange(index, "problem", e.target.value)}
                                    onClick={(e) => e.stopPropagation()}
                                    className="w-full px-2 py-1 border-0 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded resize-none min-h-[80px]"
                                    placeholder="문제점을 입력하세요"
                                />
                            </td>
                            <td className="border border-gray-300 px-2 py-2">
                                <textarea
                                    value={item.measure}
                                    onChange={(e) => handleChange(index, "measure", e.target.value)}
                                    onClick={(e) => e.stopPropagation()}
                                    className="w-full px-2 py-1 border-0 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded resize-none min-h-[80px]"
                                    placeholder="대책을 입력하세요"
                                />
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>

            <div className="text-sm text-gray-500 mt-2">
                * 삭제할 행을 클릭하여 선택한 후 삭제 버튼을 눌러주세요.
            </div>
        </div>
    );
}