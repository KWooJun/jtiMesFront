import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import Template from "@/components/layout/template";
import MainLayout from "@/components/layout/mainLayout";
import { RepairHistoryPageProvider } from "./repairHistoryPageContext";
import Filter from "./_components/filter";
import ActionButtons from "./_components/buttons";
import FlexItem from "@/components/layout/flexItem";
import Table1 from "@/app/(main)/delivery/repair-history/_components/table1";
import Table2 from "@/app/(main)/delivery/repair-history/_components/table2";


export default function Layout({
                                   children,
                                   modal,
                               }: {
    children: React.ReactNode;
    modal: React.ReactNode;
}) {
    return (
        <RepairHistoryPageProvider>
            <Template
                title="품질/출고"
                subTitle="제품수리이력"
                filter={<Filter />}
                actionButtons={<ActionButtons />}
            >
                <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
                {modal}
            </Template>
        </RepairHistoryPageProvider>
    );
}

function PageSkeleton() {
    return (
        <MainLayout direction="row" gap={4} wrap={false}>
            <FlexItem flex={0.8}>
                <Skeleton />
            </FlexItem>
            <FlexItem flex={1.7}>
                <Skeleton />
            </FlexItem>
        </MainLayout>
    );
}
