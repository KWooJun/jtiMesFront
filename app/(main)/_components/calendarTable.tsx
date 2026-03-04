"use client";

import { useState, useMemo, useEffect } from "react";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";

interface DashboardType {
    id: number;
    productName: string;
    projectId: string;
    storeDate: string;
    expectedDeliveryDate: string | null;
}

interface CalendarTableProps {
    onDateSelect: (date: string) => void;
    selectedDate: string | null;
    onDataLoaded?: (data: DashboardType[]) => void;
}

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

function getCalendarDays(year: number, month: number) {
    const firstDay = new Date(year, month, 1);
    const startOffset = firstDay.getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();
    const prevLastDay = new Date(year, month, 0).getDate();

    const days: { day: number; currentMonth: boolean }[] = [];
    for (let i = startOffset - 1; i >= 0; i--) {
        days.push({ day: prevLastDay - i, currentMonth: false });
    }
    for (let i = 1; i <= totalDays; i++) {
        days.push({ day: i, currentMonth: true });
    }
    const remaining = 42 - days.length;
    for (let i = 1; i <= remaining; i++) {
        days.push({ day: i, currentMonth: false });
    }
    return days;
}

function formatDateKey(year: number, month: number, day: number) {
    return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

export default function CalendarTable({ onDateSelect, selectedDate, onDataLoaded }: CalendarTableProps) {
    const { data } = useSWR<DashboardType[]>(`/api/dashboard`, fetcher.get);
    const [currentDate, setCurrentDate] = useState(new Date());

    // 데이터가 로드되면 부모에게 전달
    useEffect(() => {
        if (data && onDataLoaded) {
            onDataLoaded(data);
        }
    }, [data, onDataLoaded]);

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const days = useMemo(() => getCalendarDays(year, month), [year, month]);

    const { storeMap, deliveryMap } = useMemo(() => {
        const sMap: Record<string, DashboardType[]> = {};
        const dMap: Record<string, DashboardType[]> = {};
        (data || []).forEach((item) => {
            if (item.storeDate) {
                if (!sMap[item.storeDate]) sMap[item.storeDate] = [];
                sMap[item.storeDate].push(item);
            }
            if (item.expectedDeliveryDate) {
                if (!dMap[item.expectedDeliveryDate]) dMap[item.expectedDeliveryDate] = [];
                dMap[item.expectedDeliveryDate].push(item);
            }
        });
        return { storeMap: sMap, deliveryMap: dMap };
    }, [data]);

    const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
    const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));
    const goToday = () => setCurrentDate(new Date());

    const today = new Date();
    const todayKey = formatDateKey(today.getFullYear(), today.getMonth(), today.getDate());

    const rows: { day: number; currentMonth: boolean }[][] = [];
    for (let i = 0; i < days.length; i += 7) {
        rows.push(days.slice(i, i + 7));
    }

    return (
        <div style={{ display: "flex", flexDirection: "column", height: "100%", overflow: "hidden" }}>
            {/* Header */}
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "16px 20px",
                    borderBottom: "1px solid #e5e7eb",
                    flexShrink: 0,
                    minHeight: "61px",
                }}
            >
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <h1 style={{ fontSize: 20, fontWeight: 700, margin: 0, color: "#111827" }}>
                        {year}년 {month + 1}월
                    </h1>
                    <div style={{ display: "flex", gap: 4 }}>
                        <button onClick={prevMonth} style={navBtn}>◀</button>
                        <button onClick={goToday} style={{ ...navBtn, fontSize: 12, padding: "4px 12px" }}>오늘</button>
                        <button onClick={nextMonth} style={navBtn}>▶</button>
                    </div>
                </div>
                <div style={{ display: "flex", gap: 16, fontSize: 13, color: "#6b7280" }}>
                    <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <span style={{ width: 10, height: 10, borderRadius: 2, background: "#f97316", display: "inline-block" }} />
                        입고
                    </span>
                    <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <span style={{ width: 10, height: 10, borderRadius: 2, background: "#3b82f6", display: "inline-block" }} />
                        출고
                    </span>
                </div>
            </div>

            {/* Weekday headers */}
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(7, 1fr)",
                    borderBottom: "1px solid #e5e7eb",
                    flexShrink: 0,
                }}
            >
                {WEEKDAYS.map((d, i) => (
                    <div
                        key={d}
                        style={{
                            padding: "6px 0",
                            textAlign: "center",
                            fontSize: 12,
                            fontWeight: 600,
                            color: i === 0 ? "#ef4444" : i === 6 ? "#3b82f6" : "#9ca3af",
                        }}
                    >
                        {d}
                    </div>
                ))}
            </div>

            {/* Calendar grid */}
            <div style={{ flex: 1, display: "flex", flexDirection: "column", minHeight: 0, overflow: "auto" }}>
                {rows.map((row, ri) => (
                    <div
                        key={ri}
                        style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(7, 1fr)",
                            flex: 1,
                            minHeight: 0,
                        }}
                    >
                        {row.map((cell, ci) => {
                            const dateKey = cell.currentMonth ? formatDateKey(year, month, cell.day) : null;
                            const stores = dateKey ? storeMap[dateKey] || [] : [];
                            const deliveries = dateKey ? deliveryMap[dateKey] || [] : [];
                            const isToday = dateKey === todayKey;
                            const isSelected = dateKey === selectedDate;
                            const isSun = ci === 0;
                            const isSat = ci === 6;
                            const hasStore = stores.length > 0;
                            const hasDelivery = deliveries.length > 0; // ⭐ 추가
                            const hasData = hasStore || hasDelivery; // ⭐ 입고 또는 출고가 있으면 클릭 가능


                            return (
                                <div
                                    key={ci}
                                    onClick={() => hasData && dateKey && onDateSelect(dateKey)}
                                    style={{
                                        borderRight: ci < 6 ? "1px solid #f0f0f0" : "none",
                                        borderBottom: ri < rows.length - 1 ? "1px solid #f0f0f0" : "none",
                                        padding: "3px 5px",
                                        opacity: cell.currentMonth ? 1 : 0.3,
                                        overflow: "hidden",
                                        display: "flex",
                                        flexDirection: "column",
                                        background: isSelected ? "#fef3c7" : isToday ? "#eff6ff" : "transparent",
                                        cursor: hasData ? "pointer" : "default",
                                        transition: "background 0.2s",
                                    }}
                                    onMouseEnter={(e) => {
                                        if (hasData && !isSelected) { // ⭐ 변경
                                            e.currentTarget.style.background = "#f9fafb";
                                        }
                                    }}
                                    onMouseLeave={(e) => {
                                        if (hasData && !isSelected) { // ⭐ 변경
                                            e.currentTarget.style.background = isToday ? "#eff6ff" : "transparent";
                                        }
                                    }}
                                >
                                    <div
                                        style={{
                                            fontSize: 12,
                                            fontWeight: isToday ? 700 : 500,
                                            marginBottom: 1,
                                            color: isToday ? "#2563eb" : isSun ? "#ef4444" : isSat ? "#3b82f6" : "#6b7280",
                                        }}
                                    >
                                        {cell.day}
                                        {isToday && (
                                            <span
                                                style={{
                                                    fontSize: 8,
                                                    marginLeft: 3,
                                                    background: "#3b82f6",
                                                    color: "#fff",
                                                    padding: "1px 4px",
                                                    borderRadius: 3,
                                                    fontWeight: 600,
                                                    verticalAlign: "middle",
                                                }}
                                            >
                                                TODAY
                                            </span>
                                        )}
                                    </div>

                                    <div style={{ flex: 1, overflow: "auto", display: "flex", flexDirection: "column", gap: 1 }}>
                                        {stores.map((item, idx) => (
                                            <div
                                                key={`s-${idx}`}
                                                style={{
                                                    fontSize: 10,
                                                    padding: "1px 4px",
                                                    borderRadius: 3,
                                                    background: "rgba(249,115,22,0.1)",
                                                    borderLeft: "2px solid #f97316",
                                                    color: "#c2410c",
                                                    whiteSpace: "nowrap",
                                                    overflow: "hidden",
                                                    textOverflow: "ellipsis",
                                                    lineHeight: "15px",
                                                }}
                                                title={`입고 | ${item.projectId} | ${item.productName}`}
                                            >
                                                <span style={{ fontWeight: 600 }}>입</span> {item.projectId}
                                            </div>
                                        ))}
                                        {deliveries.map((item, idx) => (
                                            <div
                                                key={`d-${idx}`}
                                                onClick={(e) => {
                                                    e.stopPropagation(); // ⭐ 날짜 클릭 이벤트 방지
                                                    onDateSelect(dateKey!); // ⭐ 출고 날짜 클릭
                                                }}
                                                style={{
                                                    fontSize: 10,
                                                    padding: "1px 4px",
                                                    borderRadius: 3,
                                                    background: "rgba(59,130,246,0.1)",
                                                    borderLeft: "2px solid #3b82f6",
                                                    color: "#2563eb",
                                                    whiteSpace: "nowrap",
                                                    overflow: "hidden",
                                                    textOverflow: "ellipsis",
                                                    lineHeight: "15px",
                                                    cursor: "pointer", // ⭐ 클릭 가능 표시
                                                    transition: "background 0.2s",
                                                }}
                                                title={`출고 | ${item.projectId} | ${item.productName}`}
                                                onMouseEnter={(e) => {
                                                    e.currentTarget.style.background = "rgba(59,130,246,0.2)";
                                                }}
                                                onMouseLeave={(e) => {
                                                    e.currentTarget.style.background = "rgba(59,130,246,0.1)";
                                                }}
                                            >
                                                <span style={{ fontWeight: 600 }}>출</span> {item.projectId}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                ))}
            </div>
        </div>
    );
}

const navBtn: React.CSSProperties = {
    background: "#f3f4f6",
    border: "1px solid #e5e7eb",
    color: "#6b7280",
    borderRadius: 6,
    padding: "4px 10px",
    cursor: "pointer",
    fontSize: 13,
    fontWeight: 500,
    lineHeight: 1,
};