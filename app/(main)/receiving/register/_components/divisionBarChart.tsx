// app/(main)/receiving/register/_components/divisionBarChart.tsx
"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from "recharts";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import { useEffect } from "react";
import { usePage } from "../context";

interface DivisionData {
  storeDivision: string;
  cnt: number;
}

interface DivisionBarChartProps {
  beforeDate: string;
  afterDate: string;
}

// 막대별 색상 정의
const COLORS = [
  "#FFBB28",
  "#00C49F",
  "#0088FE",
  "#FF8042",
  "#8884d8",
  "#82ca9d",
];

export default function DivisionBarChart({
                                           beforeDate,
                                           afterDate,
                                         }: DivisionBarChartProps) {
  const { chartTriggerRefresh } = usePage(); // ⭐️ chartTriggerRefresh 가져오기

  const url = `/api/receiving/register/division?beforeDate=${beforeDate}&afterDate=${afterDate}`;
  const { data, isLoading, error, mutate } = useSWR<DivisionData[]>(url, fetcher.get);

  // ⭐️ chartTriggerRefresh가 변경되면 차트 새로고침
  useEffect(() => {
    if (chartTriggerRefresh > 0) {
      mutate();
    }
  }, [chartTriggerRefresh, mutate]);

  if (isLoading) return <div>로딩중...</div>;

  if (error) {
    return (
      <div className="text-red-500">
        <p>데이터를 불러오는데 실패했습니다.</p>
        <p className="text-sm">{error?.message}</p>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return <div>데이터가 없습니다. 날짜 범위를 확인해주세요.</div>;
  }

  const chartData = data.map((item) => ({
    name: item.storeDivision,
    개수: item.cnt,
  }));

  return (
    <div className="w-full h-[300px]">
      <ResponsiveContainer width="100%" height={300}>
        <BarChart
          data={chartData}
          margin={{
            top: 20,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="개수" radius={[10, 10, 0, 0]}>
            {chartData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
