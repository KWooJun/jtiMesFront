import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import Template from "@/components/layout/template";
import MainLayout from "@/components/layout/mainLayout";
import { UserPageProvider } from "./userPageContext";
import ActionButtons from "./_components/buttons";


export default function Layout({
                                   children,
                                   modal,
                               }: {
    children: React.ReactNode;
    modal: React.ReactNode;
}) {
    return (
        <UserPageProvider>
            <Template
                title="시스템관리"
                subTitle="사용자등록"
                actionButtons={<ActionButtons />}
            >
                <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
                {modal}
            </Template>
        </UserPageProvider>
    );
}

function PageSkeleton() {
    return (
        <MainLayout direction="row" gap={4} wrap={false}>
            <Skeleton />
        </MainLayout>
    );
}
