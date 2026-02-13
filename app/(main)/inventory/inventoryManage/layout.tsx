import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import Template from "@/components/layout/template";
import MainLayout from "@/components/layout/mainLayout";
import FlexItem from "@/components/layout/flexItem";
import { TransactionPageProvider } from "./context";
import Buttons from "./_components/buttons";
import Filter from "./_components/filter";

export default function Layout({
                                   children,
                                   modal,
                               }: {
    children: React.ReactNode;
    modal: React.ReactNode;
}) {
    return (
        <TransactionPageProvider>
            <Template
                title="자재관리"
                subTitle="수불관리"
                filter={<Filter />}
                actionButtons={<Buttons />}
            >
                <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
            </Template>
            {modal}
        </TransactionPageProvider>
    );
}

function PageSkeleton() {
    return (
        <MainLayout direction="row" gap={4} wrap={false}>
            <FlexItem flex="52%">
                <Skeleton />
            </FlexItem>
            <FlexItem flex="48%">
                <Skeleton />
            </FlexItem>
        </MainLayout>
    );
}