"use client";

import { Menu } from "lucide-react";
import { useSidebar } from "./appLayout";

export default function MobileHeader() {
    const { toggle } = useSidebar();

    return (
        <div className="md:hidden sticky top-0 z-30 bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-3">
            <button
                onClick={toggle}
                className="p-2 rounded-lg hover:bg-gray-100 transition"
            >
                <Menu size={22} className="text-gray-700" />
            </button>
            <span className="text-sm font-semibold text-gray-800">제이티아이</span>
        </div>
    );
}