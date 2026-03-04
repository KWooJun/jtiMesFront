import { proxy } from "@/libs/apiProxy";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const projectIds = searchParams.get("projectIds"); // ⭐ projectIds 파라미터 받기

  // ⭐ projectIds가 있으면 쿼리 파라미터 추가
  const endpoint = projectIds ? `/storeInfo?projectIds=${projectIds}` : "/storeInfo";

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