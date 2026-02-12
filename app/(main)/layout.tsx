"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import AppLayout from "@/components/layout/appLayout";
import MySidebar from "@/components/layout/sidebar";

export default function Layout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const isPop = pathname.startsWith("/pop");
    const [sidebarOpen, setSidebarOpen] = useState(!isPop);

    if (isPop) {
        return (
            <div className="flex min-h-screen">
                {sidebarOpen && <MySidebar />}
                <main className="flex-1 overflow-x-hidden relative">
                    <button
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        className="fixed top-2 left-2 z-50 p-2 bg-white border border-gray-300 rounded-md shadow-sm text-xs"
                    >
                        {sidebarOpen ? "✕" : "☰"}
                    </button>
                    <div className="p-2 pt-10">{children}</div>
                </main>
            </div>
        );
    }

    return (
        <AppLayout sidebar={<MySidebar />}>
            <div className="p-4">{children}</div>
        </AppLayout>
    );
}