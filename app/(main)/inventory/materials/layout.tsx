import MainLayout from "@/components/layout/mainLayout";
import Template from "@/components/layout/template";
import { Skeleton } from "@/components/ui/skeleton";
import { Suspense } from "react";
import { ContextProvider } from "./context";
import Buttons from "./_components/buttons";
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
        title="자재관리"
        subTitle="자재품목등록"
        filter={<Filter />}
        actionButtons={<Buttons />}
      >
        <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
        {modal}
      </Template>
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
