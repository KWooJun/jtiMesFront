import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import Template from "@/components/layout/template";
import MainLayout from "@/components/layout/mainLayout";
import { SecurityPageProvider } from "./securityPageContext";
import ActionButtons from "./_components/buttons";
import SecurityFilter from "./_components/filter";

export default function Layout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  return (
    <SecurityPageProvider>
      <Template
        title="시스템관리"
        subTitle="시스템 보안"
        actionButtons={<ActionButtons />}
        filter={<SecurityFilter />}
      >
        <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
        {modal}
      </Template>
    </SecurityPageProvider>
  );
}

function PageSkeleton() {
  return (
    <MainLayout direction="row" gap={4} wrap={false}>
      <Skeleton />
    </MainLayout>
  );
}
