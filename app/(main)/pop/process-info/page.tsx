import MainLayout from "@/components/layout/mainLayout";
import PageContent from "./_components/pageContent";

export default async function Page() {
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
                
                div[style*="z-index: 1001"] {
                    left: 8px !important;
                    right: 8px !important;
                    width: auto !important;
                    max-width: calc(100vw - 16px) !important;
                    padding: 12px !important;
                    top: 60px !important;
                }
                div[style*="z-index: 1001"] table {
                    width: 100% !important;
                    table-layout: fixed !important;
                }
                div[style*="z-index: 1001"] td {
                    padding: 4px !important;
                    font-size: 12px !important;
                }
                div[style*="z-index: 1001"] input,
                div[style*="z-index: 1001"] select {
                    font-size: 12px !important;
                    padding: 4px 6px !important;
                    width: 100% !important;
                    min-width: 0 !important;
                }
                div[style*="z-index: 1001"] td:first-child {
                    width: 60px !important;
                    font-size: 11px !important;
                }
            `}</style>
            <PageContent />
        </MainLayout>
    );
}