import MainLayout from "@/components/layout/mainLayout";
import Table1 from "./_components/table1";
import Table2 from "./_components/table2";
import FlexItem from "@/components/layout/flexItem";

export default async function Page() {
    return (
        <MainLayout direction="row" gap={4} wrap={false}>
            <FlexItem flex={0.8}>
                <Table1 />
            </FlexItem>
            <FlexItem flex={1.7}>
                <Table2 />
            </FlexItem>
        </MainLayout>
    );
}
