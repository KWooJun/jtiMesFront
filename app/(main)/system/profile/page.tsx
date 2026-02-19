import MainLayout from "@/components/layout/mainLayout";
import InfoSection from "./_components/infoSection";
import PasswordSection from "./_components/passwordSection";

export default async function Page() {
  return (
    <MainLayout direction="column" gap={4} wrap={false}>
      <InfoSection />
      <PasswordSection />
    </MainLayout>
  );
}
