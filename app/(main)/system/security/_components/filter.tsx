"use client";

import MyFilter from "@/components/ui/myFilter";
import { useSecurityPage } from "../securityPageContext";

export default function SecurityFilter() {
  const { onSearch } = useSecurityPage();

  const filterOptions = [
    {
      id: "userName",
      label: "성명",
      type: "input" as const,
      filterType: "client" as const,
    },
    {
      id: "isUsed",
      label: "사용여부",
      type: "select" as const,
      filterType: "client" as const,
      options: [
        { label: "전체", value: "" },
        { label: "사용", value: "true" },
        { label: "미사용", value: "false" },
      ],
    },
  ];

  return (
    <MyFilter
      filterOptions={filterOptions}
      onSearch={onSearch}
      initialValues={{}}
    />
  );
}
