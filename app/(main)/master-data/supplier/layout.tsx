import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { SupplierPageProvider } from "./supplierPageContext";
import Template from "@/components/layout/template";
import MainLayout from "@/components/layout/mainLayout";
import FlexItem from "@/components/layout/flexItem";
import Filter from "./_components/filter";
import ActionButtons from "./_components/actionButtons";

export default function Layout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  return (
    <SupplierPageProvider>
      <Template
        title="기준정보"
        subTitle="매입처 등록"
        filter={<Filter />}
        actionButtons={<ActionButtons />}
      >
        <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
      </Template>
      {modal}
    </SupplierPageProvider>
  );
}

function PageSkeleton() {
  return (
    <MainLayout direction="row" gap={4} wrap={false}>
      <FlexItem flex={1.5}>
        <Skeleton />
      </FlexItem>
      <FlexItem flex={1}>
        <Skeleton />
      </FlexItem>
    </MainLayout>
  );
}
