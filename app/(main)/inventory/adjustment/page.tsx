import { AdjustmentPageProvider } from "./context";
import MainLayout from "@/components/layout/mainLayout";
import FlexItem from "@/components/layout/flexItem";
import MaterialTable from "./_components/MaterialTable";
import AdjustmentTable from "./_components/AdjustmentTable";

export default function Page() {
    return (
        <div className="space-y-4">
            {/* 테이블 레이아웃 */}
            <MainLayout direction="row" gap={4} wrap={false}>
                {/* 왼쪽: 자재 목록 */}
                <FlexItem flex="52%">
                    <MaterialTable />
                </FlexItem>

                {/* 오른쪽: 조정 이력 */}
                <FlexItem flex="48%">
                    <AdjustmentTable />
                </FlexItem>
            </MainLayout>
        </div>
    );
}