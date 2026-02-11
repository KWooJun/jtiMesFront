import Template from "@/components/layout/template";

import { Suspense } from "react";
import MainLayout from "@/components/layout/mainLayout";
import { Skeleton } from "@/components/ui/skeleton";
import { ContextProvider } from "./inspectionPageContext";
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
    <ContextProvider>
      <Template
          title="품질/출고"
          subTitle="출고 검사"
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
