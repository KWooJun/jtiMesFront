"use client";

import MainTable from "@/components/ui/mainTable";
import { CustomerType } from "../types";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import { useCustomerPage } from "../customerPageContext";
import { useHeight } from "@/hooks/useHeight";
import { useRouter } from "next/navigation";

export default function Table1() {
  const router = useRouter();
  const { floor } = useHeight(210);
  const { selectedRow, setSelectedRow, clientFilters, setFacetedValues } =
      useCustomerPage();
  const { data, isLoading } = useSWR<CustomerType[]>(
      "/api/master-data/customer",
      fetcher.get,
  );

  const columns = [
    {
      accessorKey: "customer_name",
      header: "업체명",
      meta: { width: "200px" },
      cell: ({ row }: any) => (
          <span className="flex justify-start">{row.original.customer_name}</span>
      ),
    },
    {
      accessorKey: "business_number",
      header: "사업자 등록번호",
      meta: { width: "110px" },
    },
    {
      accessorKey: "representative_name",
      header: "대표자명",
      meta: { width: "80px" },
    },
    {
      accessorKey: "contact",
      header: "전화번호",
      meta: { width: "120px" },
    },
    {
      accessorKey: "fax",
      header: "FAX",
      meta: { width: "120px" },
    },
    {
      accessorKey: "address",
      header: "주소",
    },
    {
      accessorKey: "account_number",
      header: "계좌번호",
      meta: { width: "120px" },
    },
    {
      accessorKey: "is_active",
      header: "사용여부",
      meta: { width: "70px" },
      filterFn: (row, columnId, value) => {
        return String(row.getValue(columnId)) === String(value);
      },
      cell: ({ row }: any) => (
          <span>{row.original.is_active ? "사용" : "미사용"}</span>
      ),
    },
  ];

  const handleRowClick = (row: CustomerType) => {
    setSelectedRow(row);
  };

  const handleRowDoubleClick = (row: CustomerType) => {
    if (row.id) {
      router.push(`/master-data/customer/edit/${row.id}`);
    }
  };

  return (
      <div className="relative flex-1">
        {isLoading && <Spinner />}
        <MainTable
            data={data || []}
            onRowClick={handleRowClick}
            onRowDoubleClick={handleRowDoubleClick}
            selectedRowId={selectedRow?.id}
            columns={columns}
            className="flex-1"
            filters={clientFilters}
            onFacetedValues={setFacetedValues}
            pageSize={floor}
            fitDataRows
        />
      </div>
  );
}