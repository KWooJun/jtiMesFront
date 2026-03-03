"use client";

import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid,
    Cell,
} from "recharts";
import { useMonitoringPage } from "../monitoringPageContext";

export default function Graph() {
    const { clientFilters } = useMonitoringPage();

    const { data } = useSWR(
        `/api/process/monitoring/count-status`,
        fetcher.get,
    );

    // clientFilters의 completeDate로 필터링
    const filtered = data?.filter((item: any) => {
        const yearFilter = clientFilters?.completeDate;
        if (!yearFilter) return true;
        return item.completeDate?.includes(yearFilter);
    });

    // 필터링된 결과를 합산
    const status = filtered?.reduce(
        (acc: any, cur: any) => ({
            beforeWork: (acc.beforeWork || 0) + (cur.beforeWork || 0),
            inProgress: (acc.inProgress || 0) + (cur.inProgress || 0),
            paused: (acc.paused || 0) + (cur.paused || 0),
            completed: (acc.completed || 0) + (cur.completed || 0),
        }),
        {}
    );

    if (!status || !filtered?.length) return <div className="flex-1 text-gray-500 text-center">데이터가 없습니다.</div>;

    const chartData = [
        { name: "작업 전", value: status.beforeWork, color: "#F59E0B" },      // 주황
        { name: "작업 중", value: status.inProgress, color: "#3B82F6" },      // 파랑
        { name: "작업 중지", value: status.paused, color: "#EF4444" },        // 빨강
        { name: "작업 완료", value: status.completed, color: "#10B981" },     // 초록
    ];

    const maxValue = Math.max(...chartData.map((item) => item.value || 0));

    return (
        <div className="flex-1 min-w-[320px] flex flex-col gap-2">
            <div className="flex justify-center gap-4 text-sm">
                {chartData.map((item) => (
                    <div key={item.name} className="flex items-center gap-1">
                        <span
                            className="w-3 h-3 rounded-sm"
                            style={{ backgroundColor: item.color }}
                        />
                        <span className="text-gray-700">{item.name}</span>
                    </div>
                ))}
            </div>

            <ResponsiveContainer width="100%" height={650}>
                <BarChart
                    data={chartData}
                    margin={{ top: 10, right: 20, left: 0, bottom: 10 }}
                >
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis
                        dataKey="name"
                        tick={{ fontSize: 12 }}
                        axisLine={false}
                        tickLine={false}
                    />

                    <YAxis
                        tick={{ fontSize: 12 }}
                        axisLine={false}
                        tickLine={false}
                        allowDecimals={false}
                        domain={[0, maxValue + 5]}
                    />
                    <Tooltip
                        cursor={{ fill: "rgba(0,0,0,0.05)" }}
                        formatter={(value) => [value, ""]}
                    />
                    <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                        {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}