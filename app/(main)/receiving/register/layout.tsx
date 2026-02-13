import MainLayout from "@/components/layout/mainLayout";
import Template from "@/components/layout/template";
import { Skeleton } from "@/components/ui/skeleton";
import { Suspense } from "react";
import Buttons from "./_components/buttons";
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
        subTitle="입고정보 등록"
        filter={<Filter />}
        actionButtons={<Buttons />}
      >
        <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
      </Template>
      {modal}
    </ContextProvider>
  );
}

function PageSkeleton() {
  return (
    <MainLayout>
      <Skeleton />
    </MainLayout>
  );
}
