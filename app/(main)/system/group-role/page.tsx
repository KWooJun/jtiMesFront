import MainLayout from "@/components/layout/mainLayout";
import Table from "./_components/table";
import Table2 from "./_components/table2";
import FlexItem from "@/components/layout/flexItem";

export default async function Page() {
    return (
        <MainLayout direction="row" gap={4} wrap={false}>
            <FlexItem flex="15%">
                <Table />
            </FlexItem>
            <FlexItem flex="85%">
                <Table2 />
            </FlexItem>
        </MainLayout>
    );
}
