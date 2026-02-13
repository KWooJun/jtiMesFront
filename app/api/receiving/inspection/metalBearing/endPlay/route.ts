// app/api/receiving/inspection/metalBearing/endPlay/route.ts

import { proxy } from "@/libs/apiProxy";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  return proxy(request, {
    method: "GET",
    endpoint: `/storeInspection/metalBearing/endPlay?storeId=${id}`, // id → storeId
  });
}

export async function POST(request: NextRequest) {
  return proxy(request, {
    method: "POST",
    endpoint: "/storeInspection/metalBearing/endPlay",
    body: await request.json(),
  });
}