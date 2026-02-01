"use client";

import MainTable from "@/components/ui/mainTable";
import { fetcher } from "@/libs/fetcher";
import useSWR from "swr";

export default function Table1() {
  const { data, isLoading } = useSWR("/api/receiving/repair-plan", fetcher.get);
  const columns = [
    { accessorKey: "", header: "" },
    { accessorKey: "", header: "" },
    { accessorKey: "", header: "" },
    { accessorKey: "", header: "" },
  ];
  console.log("data", data);
  return (
    <div className="relative flex-1">
      {/* <MainTable data={data || []} columns={columns} /> */}
    </div>
  );
}
