// app/api/receiving/register/division/route.ts
import { proxy } from "@/libs/apiProxy";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const beforeDate = searchParams.get("beforeDate");
  const afterDate = searchParams.get("afterDate");

  return proxy(request, {
    endpoint: `/storeInfo/division?beforeDate=${beforeDate}&afterDate=${afterDate}`,
  });
}