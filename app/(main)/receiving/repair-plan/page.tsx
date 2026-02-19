import MainLayout from "@/components/layout/mainLayout";
import FlexItem from "@/components/layout/flexItem";
import RepairPlanTable from "./_components/RepairPlanTable";
import OutsourcingTable from "./_components/OutsourcingTable";

export default function Page() {
    return (
        <MainLayout direction="row" gap={4} wrap={false}>
            <FlexItem flex="65%">
                <RepairPlanTable />
            </FlexItem>
            <FlexItem flex="35%">
                <OutsourcingTable />
            </FlexItem>
        </MainLayout>
    );
}