import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import Template from "@/components/layout/template";
import MainLayout from "@/components/layout/mainLayout";
import { LoginHistoryPageProvider } from "./loginHistoryPageContext";
import LoginHistoryFilter from "./_components/filter";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <LoginHistoryPageProvider>
      <Template
        title="시스템관리"
        subTitle="사용이력 관리"
        filter={<LoginHistoryFilter />}
      >
        <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
      </Template>
    </LoginHistoryPageProvider>
  );
}

function PageSkeleton() {
  return (
    <MainLayout direction="row" gap={4} wrap={false}>
      <Skeleton />
    </MainLayout>
  );
}
