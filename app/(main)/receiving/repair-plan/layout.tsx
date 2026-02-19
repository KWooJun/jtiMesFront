import MainLayout from "@/components/layout/mainLayout";
import FlexItem from "@/components/layout/flexItem";
import Template from "@/components/layout/template";
import { Skeleton } from "@/components/ui/skeleton";
import { Suspense } from "react";
import { RepairPlanPageProvider } from "./context";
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
      <RepairPlanPageProvider>
        <Template
            title="입고관리"
            subTitle="수리설계"
            filter={<Filter />}
            actionButtons={<Buttons />}
        >
          <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
        </Template>
        {modal}
      </RepairPlanPageProvider>
  );
}

function PageSkeleton() {
  return (
      <MainLayout direction="row" gap={4} wrap={false}>
        <FlexItem flex="50%">
          <Skeleton />
        </FlexItem>
        <FlexItem flex="50%">
          <Skeleton />
        </FlexItem>
      </MainLayout>
  );
}