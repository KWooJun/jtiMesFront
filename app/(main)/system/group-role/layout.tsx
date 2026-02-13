import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import Template from "@/components/layout/template";
import MainLayout from "@/components/layout/mainLayout";
import { GroupRolePageProvider } from "./groupRolePageContext";
import ActionButtons from "./_components/buttons";


export default function Layout({
                                   children,
                                   modal,
                               }: {
    children: React.ReactNode;
    modal: React.ReactNode;
}) {
    return (
        <GroupRolePageProvider>
            <Template
                title="시스템관리"
                subTitle="그룹권한등록"
            >
                <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
                {modal}
            </Template>
        </GroupRolePageProvider>
    );
}

function PageSkeleton() {
    return (
        <MainLayout direction="row" gap={4} wrap={false}>
            <Skeleton />
            <Skeleton />
        </MainLayout>
    );
}
