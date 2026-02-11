import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import Template from "@/components/layout/template";
import MainLayout from "@/components/layout/mainLayout";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <Template title="모니터링" subTitle="KPI 핵심성과지표 모니터링">
      <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
    </Template>
  );
}

function PageSkeleton() {
  return (
    <MainLayout direction="row" gap={4} wrap={false}>
      <Skeleton />
    </MainLayout>
  );
}
