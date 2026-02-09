"use client";

import Link from "next/link";
import MyButton from "@/components/ui/myButton";
import { usePeriodUsagePage } from "../periodUsagePageContext";
import { fetcher } from "@/libs/fetcher";
import { useAlert } from "@/hooks/useAlert";
import { mutate } from "swr";

export default function ActionButtons() {
  const { showError, showConfirm, showSuccess } = useAlert();
  const { selectedRow, setSelectedRow } = usePeriodUsagePage();

  return <span className="flex justify-end gap-2"></span>;
}
