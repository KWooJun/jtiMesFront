import MainLayout from "@/components/layout/mainLayout";
import Table from "./_components/table";
import Charts from "./_components/charts";

export default function Page() {
  return (
    <MainLayout>
      <div className="flex flex-col w-full gap-6">
        <Table />
        <Charts />
      </div>
    </MainLayout>
  );
}
