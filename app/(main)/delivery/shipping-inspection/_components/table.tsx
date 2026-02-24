"use client";

import MainTable from "@/components/ui/mainTable";
import useSWR from "swr";
import { StoreType } from "../types";
import { fetcher } from "@/libs/fetcher";
import { useInspectionPage } from "../inspectionPageContext";
import Spinner from "@/components/ui/spinners";

export default function Table() {
  const { selectedRow, setSelectedRow, clientFilters, setFacetedValues } = useInspectionPage();
  const { data, isLoading } = useSWR<StoreType[]>(
      "/api/delivery/delivery-inspection",
      fetcher.get,
  );
  const columns = [
    { accessorKey: "id", header: "PK", meta: { hidden: true } },
    { accessorKey: "projectId", header: "프로젝트 ID" },
    { accessorKey: "productName", header: "제품명" },
    { accessorKey: "customerName", header: "업체명" },
    {
      accessorKey: "storeDate",
      header: "입고일",
      filterFn: (row: any, columnId: string, value: any) => {
        const cellValue = row.getValue(columnId);
        if (!cellValue) return false;
        const date = String(cellValue).slice(0, 10);
        const { startDate, endDate } = value;
        if (startDate && date < startDate) return false;
        if (endDate && date > endDate) return false;
        return true;
      },
    },
    { accessorKey: "testDate", header: "검사일" },
  ];

  const handleRowClick = (row: StoreType) => {
    setSelectedRow(row);
  };

  return (
      <div className="relative flex-1">
        {isLoading && <Spinner />}
        <MainTable
            data={data || []}
            columns={columns}
            pageSize={10}
            onRowClick={handleRowClick}
            selectedRowId={selectedRow?.id}
            filters={clientFilters}
            onFacetedValues={setFacetedValues}
        />
      </div>
  );
}