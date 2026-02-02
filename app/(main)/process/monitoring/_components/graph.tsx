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

export default function Graph() {
    const { data } = useSWR(
        `/api/process/monitoring/count-status`,
        fetcher.get
    );

    const status = data?.[0];
    if (!status) return <div className="flex-1">no data</div>;

    const chartData = [
        { name: "작업 전", value: status.beforeWork, color: "#6EE7E7" },
        { name: "작업 중", value: status.inProgress, color: "#4BBAD6" },
        { name: "작업 중지", value: status.paused, color: "#5E97B8" },
        { name: "작업 완료", value: status.completed, color: "#5A78B3" },
    ];

    return (
        <div className="flex-1 min-w-[320px] h-[800px] flex flex-col gap-2">
            {/* ✅ 상단 범례 */}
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

            {/* ✅ 차트 */}
            <div className="flex-1">
                <ResponsiveContainer width="100%" height="100%">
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
        </div>
    );
}
