import MainLayout from "@/components/layout/mainLayout";
import Table1 from "./_components/table1";

export default async function Page() {
    return (
        <MainLayout direction="column" gap={4} wrap={false}>
            <Table1 />
        </MainLayout>
    );
}
