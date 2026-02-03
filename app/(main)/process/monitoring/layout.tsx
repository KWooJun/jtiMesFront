import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import Template from "@/components/layout/template";
import MainLayout from "@/components/layout/mainLayout";
import { MonitoringPageProvider } from "./monitoringPageContext";
import Filter from "./_components/filter";


export default function Layout({
                                   children,
                               }: {
    children: React.ReactNode;
}) {
    return (
        <MonitoringPageProvider>
            <Template
                title="공정관리"
                subTitle="생산현황 모니터링"
                filter={<Filter />}
            >
                <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
            </Template>
        </MonitoringPageProvider>
    );
}

function PageSkeleton() {
    return (
        <MainLayout direction="column" gap={4} wrap={false}>
            <Skeleton />
            <MainLayout direction="row" gap={4} wrap={false}>
                <Skeleton />
                <Skeleton />
            </MainLayout>
        </MainLayout>
    );
}
