import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import Template from "@/components/layout/template";
import MainLayout from "@/components/layout/mainLayout";
import { ProductHistoryPageProvider } from "./productHistoryPageContext";
import Filter from "./_components/filter";


export default function Layout({
                                   children,
                                   modal,
                               }: {
    children: React.ReactNode;
    modal: React.ReactNode;
}) {
    return (
        <ProductHistoryPageProvider>
            <Template
                title="POP"
                subTitle="제품이력조회"
                //filter={<Filter />}
            >
                <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
                {modal}
            </Template>
        </ProductHistoryPageProvider>
    );
}

function PageSkeleton() {
    return (
        <MainLayout direction="row" gap={4} wrap={false}>
            <Skeleton />
        </MainLayout>
    );
}
