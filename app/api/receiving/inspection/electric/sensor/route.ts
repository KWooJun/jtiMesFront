import { proxy } from "@/libs/apiProxy";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  return proxy(request, {
    endpoint: `/storeInspection/electroInspection/multiple?storeId=${id}`,
  });
}
