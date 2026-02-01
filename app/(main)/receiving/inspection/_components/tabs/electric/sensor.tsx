"use client";

import useSWR from "swr";
import { usePage } from "../../../context";
import { SensorType } from "../../../types";
import { fetcher } from "@/libs/fetcher";
import SimpleTable from "@/components/ui/simpleTable";

export default function Sensor({ order }: { order: number }) {
  const { selectedRow } = usePage();
  const { data, isLoading } = useSWR<SensorType[]>(
    selectedRow
      ? `/api/receiving/inspection/electric/sensor?id=${selectedRow.id}`
      : null,
    fetcher.get,
  );

  const getHeader = (order: number) => {
    switch (order) {
      case 0:
        return "R.T.D";
      case 1:
        return "B.T.D";
      default:
        return "";
    }
  };

  // order와 일치하는 데이터만 필터링
  const filteredData = data?.filter((item) => item.order === order) || [];

  const columns = [
    {
      header: getHeader(order),
      columns: [
        ...(filteredData?.[0]?.resultList?.map((item) => ({
          accessorKey: `${item.result}`,
          header: `${getHeader(order)} ${item.order}`,
        })) || []),
      ],
    },
    { accessorKey: "testMethod", header: "시험방법" },
    { accessorKey: "allowableLimit", header: "허용한도" },
    { accessorKey: "testResult", header: "시험결과" },
  ];

  return <SimpleTable columns={columns} data={filteredData} />;
}
