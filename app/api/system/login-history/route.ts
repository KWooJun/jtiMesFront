import { NextRequest } from "next/server";
import { proxy } from "@/libs/apiProxy";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const year = searchParams.get("year");

  let endpoint = `/api/system/login/history`;
  if (year) {
    endpoint += `?year=${year}`;
  }

  return proxy(request, {
    endpoint,
  });
}
