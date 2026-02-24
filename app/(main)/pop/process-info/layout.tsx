import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import Template from "@/components/layout/template";
import MainLayout from "@/components/layout/mainLayout";
import { ProcessInfoPageProvider } from "./processInfoPageContext";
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
        <ProcessInfoPageProvider>
            <Template
                title="POP"
                subTitle="공정별 정보등록"
                filter={
                    <div className="mobile-filter">
                        <style>{`
                .mobile-filter > div > div:first-child {
                    display: flex !important;
                    width: 100% !important;
                    flex: 1 !important;
                }
                .mobile-filter > div > div:first-child > div {
                    flex: 1 !important;
                    border: none !important;
                }
                .mobile-filter > div {
                    gap: 8px !important;
                }
            `}</style>
                        <Filter />
                    </div>
                }
            >
                <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
                {modal}
            </Template>
        </ProcessInfoPageProvider>
    );
}

function PageSkeleton() {
    return (
        <MainLayout direction="row" gap={4} wrap={false}>
            <Skeleton />
        </MainLayout>
    );
}
