import MainLayout from "@/components/layout/mainLayout";
import Table from "./_components/table";
import Filter from "./_components/filter";

export default function Page() {
    return (
        <MainLayout direction="column" gap={4} wrap={false}>
            <style>{`
                .mobile-filter > div > div:first-child {
                    display: flex !important;
                    width: 100% !important;
                    flex: 1 !important;
                }
                .mobile-filter > div > div:first-child > div {
                    flex: 1 !important;
                    border: none !important;
                }
                .mobile-filter > div {
                    gap: 8px !important;
                }
            `}</style>
            <div className="mobile-filter">
                <Filter />
            </div>
            <Table />
        </MainLayout>
    );
}