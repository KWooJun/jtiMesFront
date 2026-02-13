import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import Template from "@/components/layout/template";
import MainLayout from "@/components/layout/mainLayout";
import FlexItem from "@/components/layout/flexItem";
import { AdjustmentPageProvider } from "./context";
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
    <AdjustmentPageProvider>
      <Template
        title="자재관리"
        subTitle="실사재고조정"
        filter={<Filter />}
        actionButtons={<Buttons />}
      >
        <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
      </Template>
      {modal}
    </AdjustmentPageProvider>
  );
}

function PageSkeleton() {
  return (
    <MainLayout direction="row" gap={4} wrap={false}>
      <FlexItem flex="320px">
        <Skeleton />
      </FlexItem>
      <FlexItem flex={1}>
        <Skeleton />
      </FlexItem>
    </MainLayout>
  );
}
