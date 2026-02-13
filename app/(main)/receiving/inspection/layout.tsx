import Template from "@/components/layout/template";

import { Suspense } from "react";
import MainLayout from "@/components/layout/mainLayout";
import { Skeleton } from "@/components/ui/skeleton";
import { ContextProvider } from "./context";
import Filter from "./_components/filter";

export default function Layout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  return (
    <ContextProvider>
      <Template
          title="입고관리"
          subTitle="입고 검사"
          filter={<Filter />}
      >
        <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
        {modal}
      </Template>
    </ContextProvider>
  );
}

function PageSkeleton() {
  return (
    <MainLayout direction="column" gap={10}>
      <Skeleton />
      <Skeleton />
    </MainLayout>
  );
}
