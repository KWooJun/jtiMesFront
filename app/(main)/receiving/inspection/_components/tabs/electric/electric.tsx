"use client";

import SimpleTable from "@/components/ui/simpleTable";

import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import { usePage } from "../../../context";
import { ElectricType } from "../../../types";

export default function Electric() {
  const { selectedRow } = usePage();
  const { data, isLoading } = useSWR<ElectricType[]>(
    selectedRow
      ? `/api/receiving/inspection/electric?id=${selectedRow.id}`
      : null,
    fetcher.get,
  );

  const getHeaderByOrder = (order: number) => {
    switch (order) {
      case 1:
        return "절연저항";
      case 2:
        return "성극지수";
      case 3:
        return "권선저항";
      case 4:
        return "절연저항";
      default:
        return "항목";
    }
  };

  const columns = [
    {
      accessorKey: "order",
      header: "항목",
      cell: (row: any) => getHeaderByOrder(row.order),
    },
    { accessorKey: "result", header: "측정값" },
    { accessorKey: "testMethod", header: "시험방법" },
    { accessorKey: "allowableLimit", header: "허용한도" },
    { accessorKey: "testResult", header: "시험결과" },
  ];
  return <SimpleTable columns={columns} data={data || []} />;
}
