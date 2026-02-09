import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import Template from "@/components/layout/template";
import MainLayout from "@/components/layout/mainLayout";
import { EquipmentUsagePageProvider } from "./equipmentUsagePageContext";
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
    <EquipmentUsagePageProvider>
      <Template
        title="전기에너지"
        subTitle="설비별 전력 사용량정보조회"
        filter={<Filter />}
        actionButtons={<ActionButtons />}
      >
        <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
        {modal}
      </Template>
    </EquipmentUsagePageProvider>
  );
}

function PageSkeleton() {
  return (
    <MainLayout direction="row" gap={4} wrap={false}>
      <Skeleton />
    </MainLayout>
  );
}
