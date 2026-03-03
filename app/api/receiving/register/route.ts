import { proxy } from "@/libs/apiProxy";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const date = searchParams.get("date");

  // endpoint에 쿼리 파라미터를 직접 포함
  const endpoint = date ? `/storeInfo?date=${date}` : "/storeInfo";

  return proxy(request, {
    endpoint,
  });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  return proxy(request, {
    method: "POST",
    endpoint: "/storeInfo",
    body,
  });
}