"use client";

import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";

export default function Table() {
  const { data, error, isLoading } = useSWR<number>(
    "/api/monitoring/kpi",
    fetcher.get,
  );

  // 고정 데이터
  const kpiData = {
    category: "P",
    kpiName: "제조리드타임",
    unit: "일/EA",
    baseline: 17.1,
    target: 15.0,
    current: Number(data) || 0,
    weight: 1,
    remark: "단축률 12% 이상",
  };

  return (
    <div className="relative">
      {isLoading && <Spinner />}

      <div className="bg-blue-100 p-2 font-bold border border-gray-300">
        KPI 핵심성과지표
      </div>

      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border border-gray-300 p-2">분야</th>
            <th className="border border-gray-300 p-2">핵심성과지표(KPI)</th>
            <th className="border border-gray-300 p-2">단위</th>
            <th className="border border-gray-300 p-2">기준(구축 전)</th>
            <th className="border border-gray-300 p-2">목표(구축 후)</th>
            <th className="border border-gray-300 p-2">현재(구축 후 실적)</th>
            <th className="border border-gray-300 p-2">가중치</th>
            <th className="border border-gray-300 p-2">비고</th>
          </tr>
        </thead>
        <tbody>
          <tr className="text-center">
            <td className="border border-gray-300 p-2">{kpiData.category}</td>
            <td className="border border-gray-300 p-2">{kpiData.kpiName}</td>
            <td className="border border-gray-300 p-2">{kpiData.unit}</td>
            <td className="border border-gray-300 p-2">
              {kpiData.baseline.toFixed(1)}
            </td>
            <td className="border border-gray-300 p-2">
              {kpiData.target.toFixed(1)}
            </td>
            <td className="border border-gray-300 p-2 font-bold">
              {kpiData.current.toFixed(1)}
            </td>
            <td className="border border-gray-300 p-2">{kpiData.weight}</td>
            <td className="border border-gray-300 p-2">{kpiData.remark}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
