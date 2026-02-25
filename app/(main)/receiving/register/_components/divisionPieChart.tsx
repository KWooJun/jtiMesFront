// app/(main)/receiving/register/_components/divisionPieChart.tsx
"use client";

import {
  Pie,
  PieChart,
  PieLabelRenderProps,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import { usePage } from "../context";
import { useEffect } from "react";

interface DivisionData {
  storeDivision: string;
  cnt: number;
}

interface DivisionPieChartProps {
  beforeDate: string;
  afterDate: string;
}

const RADIAN = Math.PI / 180;
const COLORS = {
  신규제작: "#0088FE", // 파란색
  기타: "#00C49F", // 초록색
};

const renderCustomizedLabel = ({
  cx,
  cy,
  midAngle,
  innerRadius,
  outerRadius,
  percent,
}: PieLabelRenderProps) => {
  if (cx == null || cy == null || innerRadius == null || outerRadius == null) {
    return null;
  }
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const ncx = Number(cx);
  const x = ncx + radius * Math.cos(-(midAngle ?? 0) * RADIAN);
  const ncy = Number(cy);
  const y = ncy + radius * Math.sin(-(midAngle ?? 0) * RADIAN);
  return (
    <text
      x={x}
      y={y}
      fill="white"
      textAnchor={x > ncx ? "start" : "end"}
      dominantBaseline="central"
    >
      {`${((percent ?? 1) * 100).toFixed(0)}%`}
    </text>
  );
};

export default function DivisionPieChart({
                                           beforeDate,
                                           afterDate,
                                         }: DivisionPieChartProps) {
  const { chartTriggerRefresh } = usePage(); // ⭐️ chartTriggerRefresh 가져오기

  const { data, isLoading, error, mutate } = useSWR<DivisionData[]>(
      `/api/receiving/register/division?beforeDate=${beforeDate}&afterDate=${afterDate}`,
      fetcher.get,
  );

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

  if (!data || data.length === 0) return <div>데이터가 없습니다.</div>;

  // 신규제작 찾기
  const newProduction = data.find((item) => item.storeDivision === "신규제작");

  // 나머지 항목들 합산
  const others = data
    .filter((item) => item.storeDivision !== "신규제작")
    .reduce((sum, item) => sum + item.cnt, 0);

  // 원형그래프 데이터 구성
  const chartData = [
    { name: "신규제작", value: newProduction?.cnt || 0 },
    { name: "기타", value: others },
  ];

  return (
    <div className="w-full h-[300px]">
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={chartData}
            labelLine={false}
            label={renderCustomizedLabel}
            dataKey="value"
            isAnimationActive={true}
          >
            {chartData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[entry.name as keyof typeof COLORS]}
              />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
