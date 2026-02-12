// app/api/receiving/inspection/measures/route.ts

import { proxy } from "@/libs/apiProxy";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const storeId = searchParams.get("storeId");

  return proxy(request, {
    method: "GET",
    endpoint: `/storeInspection/measures?storeId=${storeId}`,
  });
}

export async function POST(request: NextRequest) {
  return proxy(request, {
    method: "POST",
    endpoint: "/storeInspection/measures",
    body: await request.json(),
  });
}