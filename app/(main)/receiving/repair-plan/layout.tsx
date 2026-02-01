import MainLayout from "@/components/layout/mainLayout";
import Template from "@/components/layout/template";
import { Skeleton } from "@/components/ui/skeleton";
import { Suspense } from "react";

export default function Layout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  return (
    <Template title="입고관리" subTitle="수리설계">
      <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
      {modal}
    </Template>
  );
}

function PageSkeleton() {
  return (
    <MainLayout>
      <Skeleton />
    </MainLayout>
  );
}
