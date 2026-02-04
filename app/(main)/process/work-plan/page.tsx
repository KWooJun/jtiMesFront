import MainLayout from "@/components/layout/mainLayout";
import Table from "./_components/table";

export default async function Page() {
    return (
        <MainLayout direction="column" gap={4} wrap={false}>
            <Table />
        </MainLayout>
    );
}
