// app/api/receiving/inspection/metalBearing/inspection/route.ts

import { proxy } from "@/libs/apiProxy";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  return proxy(request, {
    method: "GET",
    endpoint: `/storeInspection/metalBearing/inspection?storeId=${id}`, // id → storeId 수정
  });
}

export async function POST(request: NextRequest) {
  return proxy(request, {
    method: "POST",
    endpoint: "/storeInspection/metalBearing/inspection",
    body: await request.json(),
  });
}