"use client";

import MyFilter from "@/components/ui/myFilter";
import { useLoginHistoryPage } from "../loginHistoryPageContext";

// 컴포넌트 밖에서 현재 연도 계산 (고정값)
const CURRENT_YEAR = new Date().getFullYear();

export default function LoginHistoryFilter() {
  const { selectedYear, setSelectedYear } = useLoginHistoryPage();

  const yearOptions = Array.from({ length: 6 }, (_, i) => {
    const year = CURRENT_YEAR - i;
    return { label: `${year}년`, value: year.toString() };
  });

  const filterOptions = [
    {
      id: "year",
      label: "연도",
      type: "select" as const,
      filterType: "client" as const,
      options: yearOptions,
    },
  ];

  const handleSearch = (filterData: any) => {
    const year = filterData.client?.year;
    if (year) {
      setSelectedYear(Number(year));
    }
  };

  return (
    <MyFilter
      filterOptions={filterOptions}
      onSearch={handleSearch}
      initialValues={{ year: CURRENT_YEAR.toString() }}
    />
  );
}
