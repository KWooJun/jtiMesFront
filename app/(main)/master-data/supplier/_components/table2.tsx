"use client";

import useSWR from "swr";
import { ManagerType } from "../types";
import { fetcher } from "@/libs/fetcher";
import MainTable from "@/components/ui/mainTable";
import { useSupplierPage } from "../supplierPageContext";
import { useHeight } from "@/hooks/useHeight";
import Spinner from "@/components/ui/spinners";

export default function Table2() {
  const { floor } = useHeight(210);
  const { selectedRow, clientFilters2 } = useSupplierPage();
  const { data, isLoading } = useSWR<ManagerType[]>(
    selectedRow?.id
      ? `/api/master-data/supplier/manager?supplier_id=${selectedRow?.id}`
      : null,
    fetcher.get,
  );

  const columns = [
    // { accessorKey: "id" },
    { accessorKey: "name", header: "성명", meta: { width: "80px" } },
    {
      accessorKey: "department_name",
      header: "부서",
      meta: { width: "110px" },
    },
    { accessorKey: "position", header: "직급", meta: { width: "110px" } },
    { accessorKey: "phone_number", header: "연락처", meta: { width: "120px" } },
    { accessorKey: "email", header: "이메일", meta: { width: "120px" } },
    { accessorKey: "role", header: "직무", meta: { width: "60px" } },
  ];

  return (
    <div className="relative flex-1">
      {isLoading && <Spinner />}
      <MainTable
        data={data || []}
        filters={clientFilters2}
        columns={columns}
        className="flex-1"
        pageSize={floor}
      />
    </div>
  );
}
