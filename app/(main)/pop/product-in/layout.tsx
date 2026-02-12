import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import Template from "@/components/layout/template";
import MainLayout from "@/components/layout/mainLayout";
import { ProductInPageProvider } from "./productInPageContext";
import Filter from "./_components/filter";
import ActionButtons from "./_components/buttons";


export default function Layout({
                                   children,
                                   modal,
                               }: {
    children: React.ReactNode;
    modal: React.ReactNode;
}) {
    return (
        <ProductInPageProvider>
            <Template
                title="POP"
                subTitle="제품입고등록"
                filter={<Filter />}
                actionButtons={<ActionButtons />}
            >
                <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
                {modal}
            </Template>
        </ProductInPageProvider>
    );
}

function PageSkeleton() {
    return (
        <MainLayout direction="row" gap={4} wrap={false}>
            <Skeleton />
        </MainLayout>
    );
}
