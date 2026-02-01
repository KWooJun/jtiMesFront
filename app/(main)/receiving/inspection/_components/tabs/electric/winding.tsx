"use client";

import SimpleTable from "@/components/ui/simpleTable";
import { usePage } from "../../../context";
import useSWR from "swr";
import { WindingType } from "../../../types";
import { fetcher } from "@/libs/fetcher";
import { useMemo } from "react";

export default function Winding() {
  const { selectedRow } = usePage();
  const { data, isLoading } = useSWR<WindingType>(
    selectedRow
      ? `/api/receiving/inspection/electric/winding?id=${selectedRow.id}`
      : null,
    fetcher.get,
  );

  const formattedData = useMemo(() => {
    if (!data?.resultList) return [];
    const row: any = {
      testMethod: data.testMethod,
      allowableLimit: data.allowableLimit,
      testResult: data.testResult,
    };
    data.resultList.forEach((item) => {
      row[`result_${item.order}`] = item.result;
      row[`windingResistance_${item.order}`] = item.windingResistance;
      row[`unit_${item.order}`] = item.unit;
    });
    return [row];
  }, [data]);

  const columns = useMemo(() => {
    return [
      {
        header: "권선저항",
        columns: [
          {
            accessorKey: "result_1",
            header: `${formattedData[0]?.windingResistance_1 || "windingResistance_1"}`,
            cell: (row: any) => {
              return (
                <div>
                  {row.result_1} [{row.unit_1}]
                </div>
              );
            },
          },
          {
            accessorKey: "result_2",
            header: `${formattedData[0]?.windingResistance_2 || "windingResistance_2"}`,
            cell: (row: any) => {
              return (
                <div>
                  {row.result_2} [{row.unit_2}]
                </div>
              );
            },
          },
          {
            accessorKey: "result_3",
            header: `${formattedData[0]?.windingResistance_3 || "windingResistance_3"}`,
            cell: (row: any) => {
              return (
                <div>
                  {row.result_3} [{row.unit_3}]
                </div>
              );
            },
          },
        ],
      },

      { accessorKey: "testMethod", header: "시험방법" },
      { accessorKey: "allowableLimit", header: "허용한도" },
      { accessorKey: "testResult", header: "시험결과" },
    ];
  }, [formattedData]);

  console.log("formattedData", formattedData);

  return <SimpleTable columns={columns} data={formattedData} />;
}
