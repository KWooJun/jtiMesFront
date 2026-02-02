"use client";

import MyButton from "@/components/ui/myButton";
import { usePage } from "../context";
import Link from "next/link";

export default function Buttons() {
  const { selectedRow } = usePage();
  return (
    <span className="flex justify-end gap-2">
      <Link href={"/inventory/materials/new"}>
        <MyButton>등록</MyButton>
      </Link>
      <Link href={`/inventory/materials/edit/${selectedRow?.id}`}>
        <MyButton variant="success" disabled={!selectedRow}>
          수정
        </MyButton>
      </Link>
      <Link href={`/inventory/materials/delete/${selectedRow?.id}`}>
        <MyButton variant="danger" disabled={!selectedRow}>
          삭제
        </MyButton>
      </Link>
    </span>
  );
}
