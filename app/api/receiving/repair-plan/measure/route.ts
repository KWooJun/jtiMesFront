import { proxy } from "@/libs/apiProxy";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const storeId = searchParams.get("storeId");

  return proxy(request, {
    method: "GET",
    endpoint: `/repairDesign/measure?storeId=${storeId}`,
  });
}