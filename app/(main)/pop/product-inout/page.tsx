"use client";

import { useState } from "react";
import InFilter from "../product-in/_components/filter";
import OutFilter from "../product-out/_components/filter";
import InActionButtons from "../product-in/_components/buttons";
import OutActionButtons from "../product-out/_components/buttons";
import InTable from "../product-in/_components/table1";
import OutTable from "../product-out/_components/table1";

export default function Page() {
    const [activeTab, setActiveTab] = useState<"in" | "out">("in");

    return (
        <div className="flex flex-col h-full p-2">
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

            <div className="flex gap-1 mb-2">
                <button
                    onClick={() => setActiveTab("in")}
                    className={`flex-1 py-1.5 rounded-md text-xs font-semibold border transition-all duration-300 ${
                        activeTab === "in"
                            ? "bg-white text-blue-500 border-blue-500"
                            : "bg-gray-100 text-gray-300 border-gray-200"
                    }`}
                >
                    입고
                </button>
                <button
                    onClick={() => setActiveTab("out")}
                    className={`flex-1 py-1.5 rounded-md text-xs font-semibold border transition-all duration-300 ${
                        activeTab === "out"
                            ? "bg-white text-blue-500 border-blue-500"
                            : "bg-gray-100 text-gray-300 border-gray-200"
                    }`}
                >
                    출고
                </button>
            </div>

            <div className="flex flex-col gap-2" style={{ display: activeTab === "in" ? "flex" : "none" }}>
                <div className="mobile-filter">
                    <InFilter />
                </div>
                <InActionButtons />
                <InTable />
            </div>

            <div className="flex flex-col gap-2" style={{ display: activeTab === "out" ? "flex" : "none" }}>
                <div className="mobile-filter">
                    <OutFilter />
                </div>
                <OutActionButtons />
                <OutTable />
            </div>
        </div>
    );
}