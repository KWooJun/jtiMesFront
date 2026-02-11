import MainLayout from "@/components/layout/mainLayout";
import Tab from "./_components/tab";
import Table from "./_components/table";

export default function Page() {
  return (
    <MainLayout direction="column" gap={2}>
      <Table />
      <Tab />
    </MainLayout>
  );
}
