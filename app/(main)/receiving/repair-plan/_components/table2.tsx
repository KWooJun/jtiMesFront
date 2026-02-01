import MainTable from "@/components/ui/mainTable";
import { fetcher } from "@/libs/fetcher";
import useSWR from "swr";

export default function Table2() {
  const { data, isLoading } = useSWR("/api/receiving/repair-plan", fetcher.get);
  const columns = [
    { accessorKey: "", header: "" },
    { accessorKey: "", header: "" },
    { accessorKey: "", header: "" },
    { accessorKey: "", header: "" },
  ];
  return (
    <div className="relative flex-1">
      <MainTable data={data || []} columns={columns} />
    </div>
  );
}
