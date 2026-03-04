"use client";

import { useState } from "react";
import CalendarTable from "./_components/calendarTable";
import ReceivingTable from "./_components/receivingTable";

interface DashboardType {
    id: number;
    productName: string;
    projectId: string;
    storeDate: string;
    expectedDeliveryDate: string | null;
}

export default function Page() {
    const [selectedDate, setSelectedDate] = useState<string | null>(null);
    const [dashboardData, setDashboardData] = useState<DashboardType[]>(); // ⭐ 추가

    return (
        <div
            style={{
                width: "100%",
                height: "100vh",
                display: "flex",
                background: "#ffffff",
                color: "#1f2937",
                fontFamily: "'Pretendard', 'Apple SD Gothic Neo', sans-serif",
                overflow: "hidden",
                boxSizing: "border-box",
            }}
        >
            {/* 왼쪽: 캘린더 (60%) */}
            <div style={{
                width: "60%",
                borderRight: "2px solid #e5e7eb",
                display: "flex",
                flexDirection: "column",
            }}>
                <CalendarTable
                    onDateSelect={setSelectedDate}
                    selectedDate={selectedDate}
                    onDataLoaded={setDashboardData} // ⭐ 추가
                />
            </div>

            {/* 오른쪽: 입고 정보 (40%) */}
            <div style={{
                width: "40%",
                display: "flex",
                flexDirection: "column",
            }}>
                <ReceivingTable
                    selectedDate={selectedDate}
                    dashboardData={dashboardData} // ⭐ 추가
                    onClose={() => setSelectedDate(null)}
                />
            </div>
        </div>
    );
}