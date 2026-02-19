import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import Template from "@/components/layout/template";
import MainLayout from "@/components/layout/mainLayout";
import { ProfilePageProvider } from "./profilePageContext";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <ProfilePageProvider>
      <Template title="시스템관리" subTitle="사용자 개인 관리">
        <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
      </Template>
    </ProfilePageProvider>
  );
}

function PageSkeleton() {
  return (
    <MainLayout direction="column" gap={4} wrap={false}>
      <Skeleton />
    </MainLayout>
  );
}
