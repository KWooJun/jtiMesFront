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
  ];

  return (
    <MyFilter
      filterOptions={filterOptions}
      onSearch={onSearch}
      initialValues={{}}
    />
  );
}
