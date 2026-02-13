import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import Template from "@/components/layout/template";
import MainLayout from "@/components/layout/mainLayout";
import { UserRolePageProvider } from "./userRolePageContext";


export default function Layout({
                                   children,
                               }: {
    children: React.ReactNode;
}) {
    return (
        <UserRolePageProvider>
            <Template
                title="시스템관리"
                subTitle="사용자 그룹권한관리"
            >
                <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
            </Template>
        </UserRolePageProvider>
    );
}

function PageSkeleton() {
    return (
        <MainLayout direction="row" gap={4} wrap={false}>
            <Skeleton />
        </MainLayout>
    );
}
