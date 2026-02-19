// app/(main)/receiving/register/_components/charts.tsx
"use client";

import { useState } from "react";
import DivisionBarChart from "./divisionBarChart";
import DivisionPieChart from "./divisionPieChart";

export default function Charts() {
    const startYear = 2025; // 시작 연도
    const endYear = 2030;   // 종료 연도

    const [year, setYear] = useState<number | null>(null); // null 허용
    const [month, setMonth] = useState<number | null>(null); // null 허용

    // 연도와 월을 기반으로 날짜 범위 계산
    let beforeDate: string;
    let afterDate: string;

    if (year === null) {
        // 연도 선택 안 함 - 2025년부터 2030년까지 전체
        beforeDate = `${startYear}-01-01`;
        afterDate = `${endYear}-12-31`;
    } else if (month === null) {
        // 연도만 선택 - 해당 연도 전체
        beforeDate = `${year}-01-01`;
        afterDate = `${year}-12-31`;
    } else {
        // 연도와 월 모두 선택 - 해당 월만
        beforeDate = `${year}-${String(month).padStart(2, '0')}-01`;
        const lastDay = new Date(year, month, 0).getDate();
        afterDate = `${year}-${String(month).padStart(2, '0')}-${lastDay}`;
    }

    // 연도 옵션 생성 (2025년부터 2030년까지)
    const yearOptions = Array.from(
        { length: endYear - startYear + 1 },
        (_, i) => startYear + i
    );

    // 월 옵션 생성
    const monthOptions = Array.from({ length: 12 }, (_, i) => i + 1);

    const periodText = year === null
        ? '전체 기간'
        : month === null
            ? `${year}년 전체`
            : `${year}년 ${month}월`;

    return (
        <div className="space-y-6">
            {/* 연도/월 선택 */}
            <div className="flex gap-4 items-end">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">연도</label>
                    <select
                        value={year ?? ""}
                        onChange={(e) => setYear(e.target.value ? Number(e.target.value) : null)}
                        className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="">전체</option>
                        {yearOptions.map((y) => (
                            <option key={y} value={y}>
                                {y}년
                            </option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">월</label>
                    <select
                        value={month ?? ""}
                        onChange={(e) => setMonth(e.target.value ? Number(e.target.value) : null)}
                        className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="">전체</option>
                        {monthOptions.map((m) => (
                            <option key={m} value={m}>
                                {m}월
                            </option>
                        ))}
                    </select>
                </div>
                <div className="text-sm text-gray-600 pb-2">
                    조회 기간: {beforeDate} ~ {afterDate}
                </div>
            </div>

            {/* 그래프 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-lg shadow border border-gray-200">
                    <h3 className="text-lg font-semibold mb-4 text-gray-800">
                        입고분류별 현황 ({periodText})
                    </h3>
                    <DivisionBarChart beforeDate={beforeDate} afterDate={afterDate} />
                </div>

                <div className="bg-white p-6 rounded-lg shadow border border-gray-200">
                    <h3 className="text-lg font-semibold mb-4 text-gray-800">
                        신규제작 및 수리현황 ({periodText})
                    </h3>
                    <DivisionPieChart beforeDate={beforeDate} afterDate={afterDate} />
                </div>
            </div>
        </div>
    );
}